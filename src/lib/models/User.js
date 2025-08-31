import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters'],
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email address'
    ],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long'],
  },
  avatar: {
    type: String,
    default: null,
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot exceed 500 characters'],
    default: '',
  },
  isEmailVerified: {
    type: Boolean,
    default: false,
  },
  role: {
    type: String,
    enum: {
      values: ['user', 'admin'],
      message: 'Role must be either user or admin'
    },
    default: 'user',
  },
  lastLogin: {
    type: Date,
    default: null,
  },
  accountStatus: {
    type: String,
    enum: ['active', 'suspended', 'deleted'],
    default: 'active',
  },
  // New fields for admin panel
  tasksCount: {
    type: Number,
    default: 0,
  },
  completedTasksCount: {
    type: Number,
    default: 0,
  },
  lastActiveAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

// Indexes for better query performance
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ role: 1 });
userSchema.index({ accountStatus: 1 });
userSchema.index({ createdAt: 1 });
userSchema.index({ lastActiveAt: 1 });

// Virtual for full name
userSchema.virtual('name').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual for initials (useful for avatars)
userSchema.virtual('initials').get(function() {
  return `${this.firstName.charAt(0)}${this.lastName.charAt(0)}`.toUpperCase();
});

// Virtual for completion percentage
userSchema.virtual('completionRate').get(function() {
  if (this.tasksCount === 0) return 0;
  return Math.round((this.completedTasksCount / this.tasksCount) * 100);
});

// Configure JSON output to include virtuals
userSchema.set('toJSON', { 
  virtuals: true,
  transform: function(doc, ret) {
    // Remove password from JSON output for security
    delete ret.password;
    // Remove MongoDB version key
    delete ret.__v;
    return ret;
  }
});

// Configure toObject to include virtuals
userSchema.set('toObject', { virtuals: true });

// Pre-save middleware to update lastLogin
userSchema.methods.updateLastLogin = function() {
  this.lastLogin = new Date();
  this.lastActiveAt = new Date();
  return this.save({ validateBeforeSave: false });
};

// Method to update activity timestamp
userSchema.methods.updateActivity = function() {
  this.lastActiveAt = new Date();
  return this.save({ validateBeforeSave: false });
};

// Method to increment task count
userSchema.methods.incrementTaskCount = function() {
  this.tasksCount += 1;
  return this.save({ validateBeforeSave: false });
};

// Method to decrement task count
userSchema.methods.decrementTaskCount = function() {
  this.tasksCount = Math.max(0, this.tasksCount - 1);
  return this.save({ validateBeforeSave: false });
};

// Method to increment completed tasks
userSchema.methods.incrementCompletedTasks = function() {
  this.completedTasksCount += 1;
  return this.save({ validateBeforeSave: false });
};

// Method to decrement completed tasks
userSchema.methods.decrementCompletedTasks = function() {
  this.completedTasksCount = Math.max(0, this.completedTasksCount - 1);
  return this.save({ validateBeforeSave: false });
};

// Instance method to get public profile data
userSchema.methods.getPublicProfile = function() {
  return {
    id: this._id,
    firstName: this.firstName,
    lastName: this.lastName,
    name: this.name,
    initials: this.initials,
    email: this.email,
    avatar: this.avatar,
    bio: this.bio,
    role: this.role,
    accountStatus: this.accountStatus,
    isEmailVerified: this.isEmailVerified,
    tasksCount: this.tasksCount,
    completedTasksCount: this.completedTasksCount,
    completionRate: this.completionRate,
    createdAt: this.createdAt,
    lastLogin: this.lastLogin,
    lastActiveAt: this.lastActiveAt,
  };
};

// Instance method to get admin profile data (more detailed)
userSchema.methods.getAdminProfile = function() {
  return {
    ...this.getPublicProfile(),
    // Additional admin-only fields if needed
    joinDate: this.createdAt,
    lastActive: this.lastActiveAt,
  };
};

// Static method to find active users
userSchema.statics.findActiveUsers = function() {
  return this.find({ accountStatus: 'active' });
};

// Static method to find users by role
userSchema.statics.findByRole = function(role) {
  return this.find({ role, accountStatus: 'active' });
};

// Static method to find user by email (case insensitive)
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ 
    email: email.toLowerCase().trim(),
    accountStatus: 'active'
  });
};

// Static method to get user stats for admin panel
userSchema.statics.getUserStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        totalUsers: { $sum: 1 },
        activeUsers: { 
          $sum: { 
            $cond: [{ $eq: ['$accountStatus', 'active'] }, 1, 0] 
          }
        },
        suspendedUsers: { 
          $sum: { 
            $cond: [{ $eq: ['$accountStatus', 'suspended'] }, 1, 0] 
          }
        },
        adminUsers: { 
          $sum: { 
            $cond: [{ $eq: ['$role', 'admin'] }, 1, 0] 
          }
        },
        totalTasks: { $sum: '$tasksCount' },
        totalCompletedTasks: { $sum: '$completedTasksCount' },
      }
    }
  ]);
};

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;