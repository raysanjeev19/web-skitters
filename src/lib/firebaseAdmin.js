// src/lib/firebaseAdmin.js - Server-side Firebase admin
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    }),
  });
}

export const adminDB = getFirestore();

// User operations
export const userOperations = {
  // Create user
  async createUser(userData) {
    try {
      const docRef = await adminDB.collection('users').add({
        ...userData,
        createdAt: new Date(),
        updatedAt: new Date(),
        accountStatus: 'active',
        lastLogin: null,
        isEmailVerified: false
      });
      
      console.log('User created with ID:', docRef.id);
      return { id: docRef.id, ...userData };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  // Find user by email
  async findUserByEmail(email) {
    try {
      const snapshot = await adminDB
        .collection('users')
        .where('email', '==', email.toLowerCase().trim())
        .where('accountStatus', '==', 'active')
        .limit(1)
        .get();
      
      if (snapshot.empty) {
        return null;
      }
      
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      console.error('Error finding user:', error);
      throw error;
    }
  },

  // Update user
  async updateUser(userId, updateData) {
    try {
      await adminDB.collection('users').doc(userId).update({
        ...updateData,
        updatedAt: new Date()
      });
      
      console.log('User updated:', userId);
      return true;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  // Update last login
  async updateLastLogin(userId) {
    try {
      await adminDB.collection('users').doc(userId).update({
        lastLogin: new Date(),
        updatedAt: new Date()
      });
      
      console.log('Last login updated for user:', userId);
      return true;
    } catch (error) {
      console.error('Error updating last login:', error);
      throw error;
    }
  },

  // Get user by ID
  async getUserById(userId) {
    try {
      const doc = await adminDB.collection('users').doc(userId).get();
      
      if (!doc.exists) {
        return null;
      }
      
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      console.error('Error getting user by ID:', error);
      throw error;
    }
  }
};