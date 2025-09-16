import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Generate a random 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Simulate phone OTP sending (in production, integrate with SMS service)
app.post('/make-server-040039ce/send-otp', async (c) => {
  try {
    const { phoneNumber } = await c.req.json();
    
    if (!phoneNumber || phoneNumber.length !== 10) {
      return c.json({ success: false, error: 'Invalid phone number. Must be 10 digits.' }, 400);
    }

    const otp = generateOTP();
    const otpKey = `otp_${phoneNumber}`;
    const expiryTime = Date.now() + 5 * 60 * 1000; // 5 minutes expiry
    
    // Store OTP with expiry
    await kv.set(otpKey, JSON.stringify({ otp, expiryTime }));
    
    console.log(`OTP for ${phoneNumber}: ${otp}`); // In production, send via SMS
    
    return c.json({ 
      success: true, 
      message: 'OTP sent successfully',
      // For demo purposes, returning OTP (remove in production)
      demoOtp: otp
    });
  } catch (error) {
    console.log(`Error sending OTP: ${error}`);
    return c.json({ success: false, error: 'Failed to send OTP' }, 500);
  }
});

// Verify OTP
app.post('/make-server-040039ce/verify-otp', async (c) => {
  try {
    const { phoneNumber, otp } = await c.req.json();
    
    if (!phoneNumber || !otp) {
      return c.json({ success: false, error: 'Phone number and OTP are required' }, 400);
    }

    const otpKey = `otp_${phoneNumber}`;
    const storedOtpData = await kv.get(otpKey);
    
    if (!storedOtpData) {
      return c.json({ success: false, error: 'OTP not found or expired' }, 400);
    }

    const { otp: storedOtp, expiryTime } = JSON.parse(storedOtpData);
    
    if (Date.now() > expiryTime) {
      await kv.del(otpKey);
      return c.json({ success: false, error: 'OTP expired' }, 400);
    }

    if (otp !== storedOtp) {
      return c.json({ success: false, error: 'Invalid OTP' }, 400);
    }

    // OTP verified, clean up
    await kv.del(otpKey);
    
    // Create session token
    const sessionToken = crypto.randomUUID();
    const sessionKey = `session_${phoneNumber}`;
    await kv.set(sessionKey, JSON.stringify({ 
      phoneNumber, 
      verified: true, 
      createdAt: Date.now() 
    }));
    
    return c.json({ 
      success: true, 
      message: 'OTP verified successfully',
      sessionToken 
    });
  } catch (error) {
    console.log(`Error verifying OTP: ${error}`);
    return c.json({ success: false, error: 'Failed to verify OTP' }, 500);
  }
});

// Verify Aadhaar (simulation - in production integrate with official Aadhaar API)
app.post('/make-server-040039ce/verify-aadhaar', async (c) => {
  try {
    const { phoneNumber, aadhaarNumber, name } = await c.req.json();
    
    if (!phoneNumber || !aadhaarNumber || !name) {
      return c.json({ success: false, error: 'All fields are required' }, 400);
    }

    // Basic Aadhaar format validation
    if (aadhaarNumber.length !== 12 || !/^\d{12}$/.test(aadhaarNumber)) {
      return c.json({ success: false, error: 'Invalid Aadhaar number format' }, 400);
    }

    // Check if phone number session exists
    const sessionKey = `session_${phoneNumber}`;
    const sessionData = await kv.get(sessionKey);
    
    if (!sessionData) {
      return c.json({ success: false, error: 'Invalid session. Please verify phone number first.' }, 400);
    }

    // Simulate Aadhaar verification (in production, integrate with UIDAI)
    // For demo, we'll accept any valid format Aadhaar
    const isValidAadhaar = true; // Simulation
    
    if (!isValidAadhaar) {
      return c.json({ success: false, error: 'Aadhaar verification failed' }, 400);
    }

    // Store user data
    const userId = crypto.randomUUID();
    const userKey = `user_${userId}`;
    const userData = {
      id: userId,
      phoneNumber,
      aadhaarNumber,
      name,
      verifiedAt: Date.now(),
      status: 'verified'
    };
    
    await kv.set(userKey, JSON.stringify(userData));
    await kv.set(`user_phone_${phoneNumber}`, userId);
    
    return c.json({ 
      success: true, 
      message: 'Aadhaar verified successfully',
      userId,
      userData: {
        name,
        phoneNumber,
        verifiedAt: userData.verifiedAt
      }
    });
  } catch (error) {
    console.log(`Error verifying Aadhaar: ${error}`);
    return c.json({ success: false, error: 'Failed to verify Aadhaar' }, 500);
  }
});

// Complete user profile
app.post('/make-server-040039ce/complete-profile', async (c) => {
  try {
    const { phoneNumber, name, dateOfBirth, gender, weight, height, primarySport } = await c.req.json();
    
    if (!phoneNumber || !name || !dateOfBirth || !gender || !weight || !height || !primarySport) {
      return c.json({ success: false, error: 'All profile fields are required' }, 400);
    }

    const userId = await kv.get(`user_phone_${phoneNumber}`);
    if (!userId) {
      return c.json({ success: false, error: 'User not found' }, 404);
    }

    const existingUserData = await kv.get(`user_${userId}`);
    if (!existingUserData) {
      return c.json({ success: false, error: 'User data not found' }, 404);
    }

    const user = JSON.parse(existingUserData);
    const updatedUser = {
      ...user,
      name,
      dateOfBirth,
      gender,
      weight,
      height,
      primarySport,
      profileCompleted: true,
      profileCompletedAt: Date.now()
    };

    await kv.set(`user_${userId}`, JSON.stringify(updatedUser));

    return c.json({ 
      success: true, 
      message: 'Profile completed successfully',
      userData: {
        name: updatedUser.name,
        phoneNumber: updatedUser.phoneNumber,
        verifiedAt: updatedUser.verifiedAt,
        dateOfBirth: updatedUser.dateOfBirth,
        gender: updatedUser.gender,
        weight: updatedUser.weight,
        height: updatedUser.height,
        primarySport: updatedUser.primarySport
      }
    });
  } catch (error) {
    console.log(`Error completing profile: ${error}`);
    return c.json({ success: false, error: 'Failed to complete profile' }, 500);
  }
});

// Submit performance data
app.post('/make-server-040039ce/submit-performance', async (c) => {
  try {
    const { phoneNumber, performanceData } = await c.req.json();
    
    if (!phoneNumber) {
      return c.json({ success: false, error: 'Phone number is required' }, 400);
    }

    const userId = await kv.get(`user_phone_${phoneNumber}`);
    if (!userId) {
      return c.json({ success: false, error: 'User not found' }, 404);
    }

    const existingUserData = await kv.get(`user_${userId}`);
    if (!existingUserData) {
      return c.json({ success: false, error: 'User data not found' }, 404);
    }

    const user = JSON.parse(existingUserData);
    
    // Store performance data with timestamp
    const performanceEntry = {
      data: performanceData,
      timestamp: Date.now(),
      sport: user.primarySport
    };

    // Get existing performance history or create new
    const performanceHistoryKey = `performance_${userId}`;
    const existingHistory = await kv.get(performanceHistoryKey);
    const performanceHistory = existingHistory ? JSON.parse(existingHistory) : [];
    
    performanceHistory.push(performanceEntry);
    await kv.set(performanceHistoryKey, JSON.stringify(performanceHistory));

    // Update user with latest performance
    const updatedUser = {
      ...user,
      performanceData,
      lastPerformanceUpdate: Date.now(),
      performanceSubmitted: true
    };

    await kv.set(`user_${userId}`, JSON.stringify(updatedUser));

    return c.json({ 
      success: true, 
      message: 'Performance data submitted successfully'
    });
  } catch (error) {
    console.log(`Error submitting performance: ${error}`);
    return c.json({ success: false, error: 'Failed to submit performance data' }, 500);
  }
});

// Get user profile
app.get('/make-server-040039ce/profile/:phoneNumber', async (c) => {
  try {
    const phoneNumber = c.req.param('phoneNumber');
    const userId = await kv.get(`user_phone_${phoneNumber}`);
    
    if (!userId) {
      return c.json({ success: false, error: 'User not found' }, 404);
    }

    const userData = await kv.get(`user_${userId}`);
    if (!userData) {
      return c.json({ success: false, error: 'User data not found' }, 404);
    }

    const user = JSON.parse(userData);
    return c.json({ 
      success: true, 
      userData: {
        name: user.name,
        phoneNumber: user.phoneNumber,
        verifiedAt: user.verifiedAt,
        dateOfBirth: user.dateOfBirth,
        gender: user.gender,
        weight: user.weight,
        height: user.height,
        primarySport: user.primarySport,
        performanceData: user.performanceData,
        status: user.status
      }
    });
  } catch (error) {
    console.log(`Error fetching profile: ${error}`);
    return c.json({ success: false, error: 'Failed to fetch profile' }, 500);
  }
});

Deno.serve(app.fetch);