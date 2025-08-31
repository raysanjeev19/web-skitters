// src/app/api/admin/tasks/route.js
import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/db';
import Task from '../../../../lib/models/Task';
import User from '../../../../lib/models/User';
import { requireAdmin } from '../../../../lib/auth';

// GET - Get all tasks (admin only)
export async function GET(request) {
  try {
    await requireAdmin(request);
    await connectDB();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const flagged = searchParams.get('flagged');
    const inappropriate = searchParams.get('inappropriate');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 20;
    const skip = (page - 1) * limit;

    // Build query
    let query = {};
    if (status && status !== 'all') {
      query.status = status;
    }
    if (priority && priority !== 'all') {
      query.priority = priority;
    }
    if (flagged === 'true') {
      query.flagged = true;
    }
    if (inappropriate === 'true') {
      query.inappropriate = true;
    }

    const tasks = await Task.find(query)
      .populate('createdBy', 'firstName lastName name email')
      .populate('flaggedBy', 'firstName lastName name email')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);

    const total = await Task.countDocuments(query);

    return NextResponse.json({
      success: true,
      tasks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Admin tasks GET error:', error.message);
    return NextResponse.json(
      { error: error.message },
      { status: error.message === 'Admin access required' ? 403 : 500 }
    );
  }
}

// PUT - Update task (flag/unflag, mark inappropriate)
export async function PUT(request) {
  try {
    const session = await requireAdmin(request);
    const body = await request.json();
    await connectDB();

    const { taskId, action, reason, moderationNotes } = body;

    if (!taskId) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      );
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }

    let updatedTask;

    switch (action) {
      case 'flag':
        updatedTask = await task.flagTask(reason, session.user.id);
        break;
      
      case 'unflag':
        updatedTask = await task.unflagTask();
        break;
      
      case 'markInappropriate':
        updatedTask = await task.markInappropriate(moderationNotes, session.user.id);
        break;
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

    await updatedTask.populate('createdBy flaggedBy', 'firstName lastName name email');

    return NextResponse.json({
      success: true,
      task: updatedTask,
      message: `Task ${action} successful`
    });

  } catch (error) {
    console.error('Admin task update error:', error.message);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete task (admin only)
export async function DELETE(request) {
  try {
    await requireAdmin(request);
    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get('id');
    await connectDB();

    if (!taskId) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      );
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }

    // Update user task counts
    const user = await User.findById(task.createdBy);
    if (user) {
      await user.decrementTaskCount();
      if (task.completed) {
        await user.decrementCompletedTasks();
      }
    }

    await Task.findByIdAndDelete(taskId);

    return NextResponse.json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch (error) {
    console.error('Admin task deletion error:', error.message);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}