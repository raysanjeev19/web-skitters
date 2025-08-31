// src/app/api/register/route.js - Firebase version
import bcrypt from 'bcryptjs';
import { userOperations } from '@/lib/firebaseAdmin';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { firstName, lastName, email, password } = await request.json();
    
    console.log('🚀 Registration attempt for:', email);

    // Enhanced input validation
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !password) {
      console.log('❌ Missing required fields');
      return NextResponse.json({ 
        error: 'All fields are required' 
      }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email.trim())) {
      console.log('❌ Invalid email format:', email);
      return NextResponse.json({ 
        error: 'Please enter a valid email address' 
      }, { status: 400 });
    }

    // Validate password strength
    if (password.length < 6) {
      console.log('❌ Password too short');
      return NextResponse.json({ 
        error: 'Password must be at least 6 characters long' 
      }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await userOperations.findUserByEmail(email);
    
    if (existingUser) {
      console.log('❌ User already exists:', email);
      const existingUserName = `${existingUser.firstName} ${existingUser.lastName}`;
      return NextResponse.json({ 
        error: 'This email is already registered. Please sign in to your existing account or use a different email address.',
        userExists: true,
        existingUserName: existingUserName
      }, { status: 400 });
    }

    // Hash password with enhanced security
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log('✅ Password hashed successfully');

    // Create user data
    const userData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: 'user',
      bio: '',
      avatar: null
    };

    // Save user to Firebase
    const newUser = await userOperations.createUser(userData);
    console.log('✅ User saved to Firebase:', newUser.email);

    // Create response data (exclude password)
    const userResponse = {
      id: newUser.id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      name: `${newUser.firstName} ${newUser.lastName}`,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.createdAt
    };

    return NextResponse.json({
      message: 'Account created successfully!',
      user: userResponse,
      success: true
    }, { status: 201 });

  } catch (error) {
    console.error('❌ Registration error:', error);
    
    // Handle Firebase errors
    if (error.code === 'permission-denied') {
      console.log('❌ Firebase permission denied');
      return NextResponse.json({ 
        error: 'Database access denied. Please check configuration.'
      }, { status: 500 });
    }

    // Handle Firebase quota exceeded
    if (error.code === 'resource-exhausted') {
      console.log('❌ Firebase quota exceeded');
      return NextResponse.json({ 
        error: 'Service temporarily unavailable. Please try again later.'
      }, { status: 503 });
    }

    // Generic error fallback
    return NextResponse.json({ 
      error: 'Something went wrong. Please try again later.' 
    }, { status: 500 });
  }
}