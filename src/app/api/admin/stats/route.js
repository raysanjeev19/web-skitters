import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/db';
import User from '../../../../lib/models/User';
import Task from '../../../../lib/models/Task';
import { requireAdmin } from '../../../../lib/auth';

// GET - Get admin dashboard statistics
export async function GET(request) {
  try {
    await requireAdmin(request);
    await connectDB();

    // Get user statistics
    const userStats = await User.aggregate([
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

    // Get task statistics
    const taskStats = await Task.aggregate([
      {
        $group: {
          _id: null,
          totalTasks: { $sum: 1 },
          todoTasks: { 
            $sum: { 
              $cond: [{ $eq: ['$status', 'todo'] }, 1, 0] 
            }
          },
          inProgressTasks: { 
            $sum: { 
              $cond: [{ $eq: ['$status', 'in-progress'] }, 1, 0] 
            }
          },
          completedTasks: { 
            $sum: { 
              $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] 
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
        }
      }
    ]);

    // Get recent activity (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentStats = await Promise.all([
      User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Task.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Task.countDocuments({ flaggedAt: { $gte: thirtyDaysAgo } }),
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        users: userStats[0] || {
          totalUsers: 0,
          activeUsers: 0,
          suspendedUsers: 0,
          adminUsers: 0,
          totalTasks: 0,
          totalCompletedTasks: 0,
        },
        tasks: taskStats[0] || {
          totalTasks: 0,
          todoTasks: 0,
          inProgressTasks: 0,
          completedTasks: 0,
          flaggedTasks: 0,
          inappropriateTasks: 0,
          highPriorityTasks: 0,
        },
        recent: {
          newUsers: recentStats[0],
          newTasks: recentStats[1],
          flaggedTasks: recentStats[2],
        }
      }
    });

  } catch (error) {
    console.error('Admin stats error:', error.message);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}