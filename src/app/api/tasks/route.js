import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Task from '@/lib/models/Task';

// GET - Fetch user's tasks
export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    // Users can only see their own tasks, admins can see any user's tasks
    if (session.user.role !== 'admin' && userId && userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    
    const targetUserId = userId || session.user.id;
    
    const tasks = await Task.find({ 
      createdBy: targetUserId 
    }).sort({ createdAt: -1 });
    
    return NextResponse.json({ 
      tasks: tasks,
      count: tasks.length 
    });
    
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

// POST - Create new task
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, priority, dueDate, tags, assignees } = body;

    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    await connectDB();
    
    const task = await Task.create({
      title,
      description,
      priority: priority || 'medium',
      dueDate,
      tags: tags || [],
      assignees: assignees || [session.user.name],
      status: 'todo',
      completed: false,
      createdBy: session.user.id,
      createdAt: new Date()
    });
    
    return NextResponse.json({ 
      task,
      message: 'Task created successfully' 
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error creating task:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

// PUT - Update task
export async function PUT(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { taskId, ...updates } = body;

    if (!taskId) {
      return NextResponse.json({ error: 'Task ID is required' }, { status: 400 });
    }

    await connectDB();
    
    const task = await Task.findById(taskId);
    
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }
    
    // Users can only update their own tasks, admins can update any task
    if (session.user.role !== 'admin' && task.createdBy.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    
    const updatedTask = await Task.findByIdAndUpdate(
      taskId, 
      { ...updates, updatedAt: new Date() },
      { new: true }
    );
    
    return NextResponse.json({ 
      task: updatedTask,
      message: 'Task updated successfully' 
    });
    
  } catch (error) {
    console.error('Error updating task:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

// DELETE - Delete task
export async function DELETE(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get('taskId');

    if (!taskId) {
      return NextResponse.json({ error: 'Task ID is required' }, { status: 400 });
    }

    await connectDB();
    
    const task = await Task.findById(taskId);
    
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }
    
    // Users can only delete their own tasks, admins can delete any task
    if (session.user.role !== 'admin' && task.createdBy.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    
    await Task.findByIdAndDelete(taskId);
    
    return NextResponse.json({ 
      message: 'Task deleted successfully' 
    });
    
  } catch (error) {
    console.error('Error deleting task:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}