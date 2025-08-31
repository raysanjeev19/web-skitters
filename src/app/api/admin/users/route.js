import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import Task from '@/lib/models/Task';

// GET - Admin: Get all users with their task stats
export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);
    
    // Only admins can access user list
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 20;
    const skip = (page - 1) * limit;

    // Build query
    let query = {};
    if (role && role !== 'all') {
      query.role = role;
    }
    if (status && status !== 'all') {
      query.accountStatus = status;
    }
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Get users (exclude passwords)
    const users = await User.find(query, { password: 0 })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);
    
    const totalUsers = await User.countDocuments(query);
    
    // Get task stats for each user efficiently
    const userIds = users.map(user => user._id);
    const taskStats = await Task.aggregate([
      { $match: { createdBy: { $in: userIds } } },
      {
        $group: {
          _id: '$createdBy',
          taskCount: { $sum: 1 },
          completedTasks: {
            $sum: { $cond: [{ $eq: ['$completed', true] }, 1, 0] }
          }
        }
      }
    ]);

    // Map stats to users
    const statsMap = {};
    taskStats.forEach(stat => {
      statsMap[stat._id.toString()] = {
        taskCount: stat.taskCount,
        completedTasks: stat.completedTasks
      };
    });
    
    const usersWithStats = users.map(user => {
      const stats = statsMap[user._id.toString()] || { taskCount: 0, completedTasks: 0 };
      return {
        ...user.toObject(),
        tasksCount: stats.taskCount,
        completedTasksCount: stats.completedTasks,
        completionRate: stats.taskCount > 0 ? Math.round((stats.completedTasks / stats.taskCount) * 100) : 0,
        joinDate: user.createdAt,
        lastActive: user.lastActiveAt || user.lastLogin || user.createdAt,
        avatar: user.firstName?.charAt(0) + user.lastName?.charAt(0) || 'U'
      };
    });
    
    // Get summary stats
    const activeUsers = users.filter(u => u.accountStatus === 'active').length;
    const suspendedUsers = users.filter(u => u.accountStatus === 'suspended').length;
    const adminUsers = users.filter(u => u.role === 'admin').length;
    
    return NextResponse.json({ 
      success: true,
      users: usersWithStats,
      pagination: {
        page,
        limit,
        total: totalUsers,
        pages: Math.ceil(totalUsers / limit)
      },
      summary: {
        totalUsers,
        activeUsers,
        suspendedUsers,
        adminUsers
      }
    });
    
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Server error' 
    }, { status: 500 });
  }
}

// PUT - Admin: Update user (role, status, etc.)
export async function PUT(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { userId, role, accountStatus, ...otherUpdates } = body;

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    await connectDB();
    
    // Prevent admin from demoting themselves
    if (userId === session.user.id && role && role !== 'admin') {
      return NextResponse.json({ 
        error: 'Cannot change your own admin role' 
      }, { status: 400 });
    }

    // Prevent admin from suspending themselves
    if (userId === session.user.id && accountStatus === 'suspended') {
      return NextResponse.json({ 
        error: 'Cannot suspend your own account' 
      }, { status: 400 });
    }
    
    // Build update object
    const updates = { ...otherUpdates };
    if (role) updates.role = role;
    if (accountStatus) updates.accountStatus = accountStatus;
    updates.updatedAt = new Date();
    
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, select: '-password', runValidators: true }
    );
    
    if (!updatedUser) {
      return NextResponse.json({ 
        success: false,
        error: 'User not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true,
      user: updatedUser,
      message: 'User updated successfully' 
    });
    
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Server error' 
    }, { status: 500 });
  }
}

// DELETE - Admin: Delete user and all their tasks
export async function DELETE(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    // Prevent admin from deleting themselves
    if (userId === session.user.id) {
      return NextResponse.json({ 
        error: 'Cannot delete your own account' 
      }, { status: 400 });
    }

    await connectDB();
    
    // Get task count before deletion for logging
    const taskCount = await Task.countDocuments({ createdBy: userId });
    
    // Delete user and all their tasks
    const [deletedUser] = await Promise.all([
      User.findByIdAndDelete(userId),
      Task.deleteMany({ createdBy: userId })
    ]);

    if (!deletedUser) {
      return NextResponse.json({ 
        success: false,
        error: 'User not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true,
      message: `User and ${taskCount} associated tasks deleted successfully`
    });
    
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Server error' 
    }, { status: 500 });
  }
}
