import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/db';
import Task from '../../../lib/models/Task';
import User from '../../../lib/models/User';
import { requireAuth, requireAdmin } from '../../../lib/auth';

// GET - Fetch user's tasks
export async function GET(request) {
  try {
    const session = await requireAuth(request);
    await connectDB();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    
    // Build query
    let query = { createdBy: session.user.id };
    
    if (status && status !== 'all') {
      query.status = status;
    }
    
    if (priority && priority !== 'all') {
      query.priority = priority;
    }

    const tasks = await Task.find(query)
      .populate('createdBy', 'firstName lastName name email')
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      tasks,
      count: tasks.length
    });

  } catch (error) {
    console.error('Tasks GET error:', error.message);
    return NextResponse.json(
      { error: error.message },
      { status: error.message === 'Authentication required' ? 401 : 500 }
    );
  }
}

// POST - Create new task
export async function POST(request) {
  try {
    const session = await requireAuth(request);
    const body = await request.json();
    await connectDB();

    // Validate required fields
    if (!body.title?.trim()) {
      return NextResponse.json(
        { error: 'Task title is required' },
        { status: 400 }
      );
    }

    // Create task
    const task = new Task({
      title: body.title.trim(),
      description: body.description?.trim() || '',
      status: body.status || 'todo',
      priority: body.priority || 'medium',
      dueDate: body.dueDate ? new Date(body.dueDate) : null,
      tags: body.tags || [],
      assignees: body.assignees || ['You'],
      reminder: body.reminder || false,
      reminderDate: body.reminderDate ? new Date(body.reminderDate) : null,
      createdBy: session.user.id,
      completed: false
    });

    await task.save();

    // Update user task count
    const user = await User.findById(session.user.id);
    if (user) {
      await user.incrementTaskCount();
    }

    // Populate the created task
    await task.populate('createdBy', 'firstName lastName name email');

    return NextResponse.json({
      success: true,
      task,
      message: 'Task created successfully'
    }, { status: 201 });

  } catch (error) {
    console.error('Task creation error:', error.message);
    return NextResponse.json(
      { error: error.message || 'Failed to create task' },
      { status: 500 }
    );
  }
}

// PUT - Update task
export async function PUT(request) {
  try {
    const session = await requireAuth(request);
    const body = await request.json();
    await connectDB();

    const { taskId, ...updates } = body;

    if (!taskId) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      );
    }

    // Find task and verify ownership
    const task = await Task.findOne({
      _id: taskId,
      createdBy: session.user.id
    });

    if (!task) {
      return NextResponse.json(
        { error: 'Task not found or access denied' },
        { status: 404 }
      );
    }

    // Track completion status change
    const wasCompleted = task.completed;
    const willBeCompleted = updates.completed || updates.status === 'completed';

    // Update task
    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      {
        ...updates,
        completed: willBeCompleted,
        status: willBeCompleted ? 'completed' : (updates.status || task.status)
      },
      { new: true, runValidators: true }
    ).populate('createdBy', 'firstName lastName name email');

    // Update user completed task count if status changed
    if (!wasCompleted && willBeCompleted) {
      const user = await User.findById(session.user.id);
      if (user) {
        await user.incrementCompletedTasks();
      }
    } else if (wasCompleted && !willBeCompleted) {
      const user = await User.findById(session.user.id);
      if (user) {
        await user.decrementCompletedTasks();
      }
    }

    return NextResponse.json({
      success: true,
      task: updatedTask,
      message: 'Task updated successfully'
    });

  } catch (error) {
    console.error('Task update error:', error.message);
    return NextResponse.json(
      { error: error.message || 'Failed to update task' },
      { status: 500 }
    );
  }
}

// DELETE - Delete task
export async function DELETE(request) {
  try {
    const session = await requireAuth(request);
    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get('id');
    await connectDB();

    if (!taskId) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      );
    }

    // Find task and verify ownership
    const task = await Task.findOne({
      _id: taskId,
      createdBy: session.user.id
    });

    if (!task) {
      return NextResponse.json(
        { error: 'Task not found or access denied' },
        { status: 404 }
      );
    }

    // Check if task was completed
    const wasCompleted = task.completed;

    // Delete task
    await Task.findByIdAndDelete(taskId);

    // Update user counts
    const user = await User.findById(session.user.id);
    if (user) {
      await user.decrementTaskCount();
      if (wasCompleted) {
        await user.decrementCompletedTasks();
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch (error) {
    console.error('Task deletion error:', error.message);
    return NextResponse.json(
      { error: error.message || 'Failed to delete task' },
      { status: 500 }
    );
  }
}