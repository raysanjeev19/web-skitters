import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['todo', 'in-progress', 'completed'],
    default: 'todo'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  dueDate: {
    type: Date
  },
  completed: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true
  }],
  assignees: [{
    type: String,
    trim: true
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // For team assignments (future feature)
  assignedTo: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  // Admin moderation fields
  flagged: {
    type: Boolean,
    default: false
  },
  flagReason: {
    type: String,
    trim: true,
    default: ''
  },
  flaggedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  flaggedAt: {
    type: Date
  },
  inappropriate: {
    type: Boolean,
    default: false
  },
  moderationNotes: {
    type: String,
    trim: true
  },
  // Reminder feature
  reminder: {
    type: Boolean,
    default: false
  },
  reminderDate: {
    type: Date
  },
  // For comments/notes
  notes: [{
    content: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  // For attachments (future feature)
  attachments: [{
    filename: String,
    url: String,
    size: Number,
    type: String
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
taskSchema.index({ createdBy: 1, status: 1 });
taskSchema.index({ createdBy: 1, dueDate: 1 });
taskSchema.index({ createdBy: 1, priority: 1 });
taskSchema.index({ flagged: 1 });
taskSchema.index({ inappropriate: 1 });
taskSchema.index({ createdAt: -1 });

// Virtual for completion percentage
taskSchema.virtual('completionRate').get(function() {
  return this.completed ? 100 : 0;
});

// Virtual to check if task is overdue
taskSchema.virtual('isOverdue').get(function() {
  if (!this.dueDate) return false;
  return new Date() > this.dueDate && !this.completed;
});

// Virtual for user display name from populated createdBy
taskSchema.virtual('createdByName').get(function() {
  if (this.createdBy && this.createdBy.name) {
    return this.createdBy.name;
  }
  return 'Unknown User';
});

taskSchema.set('toJSON', { virtuals: true });

// Instance method to flag task (for admin use)
taskSchema.methods.flagTask = function(reason, adminId) {
  this.flagged = true;
  this.flagReason = reason;
  this.flaggedBy = adminId;
  this.flaggedAt = new Date();
  return this.save();
};

// Instance method to unflag task
taskSchema.methods.unflagTask = function() {
  this.flagged = false;
  this.flagReason = '';
  this.flaggedBy = null;
  this.flaggedAt = null;
  return this.save();
};

// Instance method to mark as inappropriate
taskSchema.methods.markInappropriate = function(notes, adminId) {
  this.inappropriate = true;
  this.moderationNotes = notes;
  this.flagged = true;
  this.flaggedBy = adminId;
  this.flaggedAt = new Date();
  return this.save();
};

// Static method to find tasks by user
taskSchema.statics.findByUser = function(userId) {
  return this.find({ createdBy: userId }).populate('createdBy', 'firstName lastName name email');
};

// Static method to find flagged tasks
taskSchema.statics.findFlagged = function() {
  return this.find({ flagged: true }).populate('createdBy flaggedBy', 'firstName lastName name email');
};

// Static method to find inappropriate tasks
taskSchema.statics.findInappropriate = function() {
  return this.find({ inappropriate: true }).populate('createdBy flaggedBy', 'firstName lastName name email');
};

// Static method to get task statistics
taskSchema.statics.getTaskStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        totalTasks: { $sum: 1 },
        completedTasks: { 
          $sum: { 
            $cond: [{ $eq: ['$completed', true] }, 1, 0] 
          }
        },
        flaggedTasks: { 
          $sum: { 
            $cond: [{ $eq: ['$flagged', true] }, 1, 0] 
          }
        },
        inappropriateTasks: { 
          $sum: { 
            $cond: [{ $eq: ['$inappropriate', true] }, 1, 0] 
          }
        },
        highPriorityTasks: { 
          $sum: { 
            $cond: [{ $eq: ['$priority', 'high'] }, 1, 0] 
          }
        },
        overdueTasks: {
          $sum: {
            $cond: [
              {
                $and: [
                  { $lt: ['$dueDate', new Date()] },
                  { $eq: ['$completed', false] }
                ]
              },
              1,
              0
            ]
          }
        }
      }
    }
  ]);
};

const Task = mongoose.models.Task || mongoose.model('Task', taskSchema);

export default Task;