import { Hono } from 'hono'
import { cors } from 'hono/cors'

// Simple in-memory storage for demo
// In production, you would use Supabase database
const storage = new Map();

const app = new Hono()

// Configure CORS
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))

// Health check endpoint
app.get('/', (c) => {
  return c.json({ 
    success: true, 
    message: 'Sports Ministry Authentication Server',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  })
})

// Send OTP endpoint
app.post('/send-otp', async (c) => {
  try {
    const { phoneNumber } = await c.req.json()
    
    if (!phoneNumber || phoneNumber.length !== 10) {
      return c.json({ success: false, error: 'Valid 10-digit phone number is required' }, 400)
    }

    // Generate demo OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    
    // Store OTP with expiration (5 minutes)
    const otpData = {
      otp,
      phoneNumber,
      createdAt: Date.now(),
      expiresAt: Date.now() + (5 * 60 * 1000),
      verified: false
    }
    
    storage.set(`otp_${phoneNumber}`, otpData)
    
    return c.json({ 
      success: true, 
      message: 'OTP sent successfully',
      demoOtp: otp // For demo purposes only
    })
  } catch (error) {
    console.log(`Error sending OTP: ${error}`)
    return c.json({ success: false, error: 'Failed to send OTP' }, 500)
  }
})

// Verify OTP endpoint
app.post('/verify-otp', async (c) => {
  try {
    const { phoneNumber, otp } = await c.req.json()
    
    if (!phoneNumber || !otp) {
      return c.json({ success: false, error: 'Phone number and OTP are required' }, 400)
    }

    const storedOtpData = storage.get(`otp_${phoneNumber}`)
    
    if (!storedOtpData) {
      return c.json({ success: false, error: 'OTP not found. Please request a new OTP.' }, 404)
    }

    if (Date.now() > storedOtpData.expiresAt) {
      storage.delete(`otp_${phoneNumber}`)
      return c.json({ success: false, error: 'OTP has expired. Please request a new OTP.' }, 400)
    }

    if (storedOtpData.otp !== otp) {
      return c.json({ success: false, error: 'Invalid OTP. Please try again.' }, 400)
    }

    // Mark OTP as verified
    storedOtpData.verified = true
    storage.set(`otp_${phoneNumber}`, storedOtpData)

    return c.json({ 
      success: true, 
      message: 'OTP verified successfully' 
    })
  } catch (error) {
    console.log(`Error verifying OTP: ${error}`)
    return c.json({ success: false, error: 'Failed to verify OTP' }, 500)
  }
})

// Verify Aadhaar endpoint
app.post('/verify-aadhaar', async (c) => {
  try {
    const { phoneNumber, aadhaarNumber, name } = await c.req.json()
    
    if (!phoneNumber || !aadhaarNumber || !name) {
      return c.json({ success: false, error: 'Phone number, Aadhaar number, and name are required' }, 400)
    }

    // Check if OTP was verified for this phone number
    const storedOtpData = storage.get(`otp_${phoneNumber}`)
    if (!storedOtpData || !storedOtpData.verified) {
      return c.json({ success: false, error: 'Phone number not verified. Please verify OTP first.' }, 400)
    }

    // Demo Aadhaar validation (in real system, integrate with UIDAI)
    if (aadhaarNumber.length !== 12) {
      return c.json({ success: false, error: 'Invalid Aadhaar number format' }, 400)
    }

    // Create user record
    const userData = {
      name,
      phoneNumber,
      aadhaarNumber,
      verifiedAt: Date.now(),
      status: 'verified'
    }

    // Generate unique user ID
    const userId = `user_${phoneNumber}_${Date.now()}`
    storage.set(userId, userData)
    storage.set(`user_phone_${phoneNumber}`, userId)

    return c.json({ 
      success: true, 
      message: 'Aadhaar verified successfully',
      userData: {
        name: userData.name,
        phoneNumber: userData.phoneNumber,
        verifiedAt: userData.verifiedAt
      }
    })
  } catch (error) {
    console.log(`Error verifying Aadhaar: ${error}`)
    return c.json({ success: false, error: 'Failed to verify Aadhaar' }, 500)
  }
})

// Complete user profile
app.post('/complete-profile', async (c) => {
  try {
    const { phoneNumber, name, dateOfBirth, gender, weight, height, primarySport } = await c.req.json()
    
    if (!phoneNumber || !name || !dateOfBirth || !gender || !weight || !height || !primarySport) {
      return c.json({ success: false, error: 'All profile fields are required' }, 400)
    }

    const userId = storage.get(`user_phone_${phoneNumber}`)
    if (!userId) {
      return c.json({ success: false, error: 'User not found' }, 404)
    }

    const existingUserData = storage.get(userId)
    if (!existingUserData) {
      return c.json({ success: false, error: 'User data not found' }, 404)
    }

    const updatedUser = {
      ...existingUserData,
      name,
      dateOfBirth,
      gender,
      weight,
      height,
      primarySport,
      profileCompleted: true,
      profileCompletedAt: Date.now()
    }

    storage.set(userId, updatedUser)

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
    })
  } catch (error) {
    console.log(`Error completing profile: ${error}`)
    return c.json({ success: false, error: 'Failed to complete profile' }, 500)
  }
})

// Submit performance data
app.post('/submit-performance', async (c) => {
  try {
    const { phoneNumber, performanceData } = await c.req.json()
    
    if (!phoneNumber) {
      return c.json({ success: false, error: 'Phone number is required' }, 400)
    }

    const userId = storage.get(`user_phone_${phoneNumber}`)
    if (!userId) {
      return c.json({ success: false, error: 'User not found' }, 404)
    }

    const existingUserData = storage.get(userId)
    if (!existingUserData) {
      return c.json({ success: false, error: 'User data not found' }, 404)
    }

    // Store performance data with timestamp
    const performanceEntry = {
      data: performanceData,
      timestamp: Date.now(),
      sport: existingUserData.primarySport
    }

    // Get existing performance history or create new
    const performanceHistoryKey = `performance_${userId}`
    const existingHistory = storage.get(performanceHistoryKey) || []
    
    existingHistory.push(performanceEntry)
    storage.set(performanceHistoryKey, existingHistory)

    // Update user with latest performance
    const updatedUser = {
      ...existingUserData,
      performanceData,
      lastPerformanceUpdate: Date.now(),
      performanceSubmitted: true
    }

    storage.set(userId, updatedUser)

    return c.json({ 
      success: true, 
      message: 'Performance data submitted successfully'
    })
  } catch (error) {
    console.log(`Error submitting performance: ${error}`)
    return c.json({ success: false, error: 'Failed to submit performance data' }, 500)
  }
})

// Get user profile
app.get('/profile/:phoneNumber', async (c) => {
  try {
    const phoneNumber = c.req.param('phoneNumber')
    const userId = storage.get(`user_phone_${phoneNumber}`)
    
    if (!userId) {
      return c.json({ success: false, error: 'User not found' }, 404)
    }

    const userData = storage.get(userId)
    if (!userData) {
      return c.json({ success: false, error: 'User data not found' }, 404)
    }

    return c.json({ 
      success: true, 
      userData: {
        name: userData.name,
        phoneNumber: userData.phoneNumber,
        verifiedAt: userData.verifiedAt,
        dateOfBirth: userData.dateOfBirth,
        gender: userData.gender,
        weight: userData.weight,
        height: userData.height,
        primarySport: userData.primarySport,
        performanceData: userData.performanceData,
        status: userData.status
      }
    })
  } catch (error) {
    console.log(`Error fetching profile: ${error}`)
    return c.json({ success: false, error: 'Failed to fetch profile' }, 500)
  }
})

// Resend OTP endpoint
app.post('/resend-otp', async (c) => {
  try {
    const { phoneNumber } = await c.req.json()
    
    if (!phoneNumber || phoneNumber.length !== 10) {
      return c.json({ success: false, error: 'Valid 10-digit phone number is required' }, 400)
    }

    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    
    // Store new OTP with expiration (5 minutes)
    const otpData = {
      otp,
      phoneNumber,
      createdAt: Date.now(),
      expiresAt: Date.now() + (5 * 60 * 1000),
      verified: false
    }
    
    storage.set(`otp_${phoneNumber}`, otpData)
    
    return c.json({ 
      success: true, 
      message: 'New OTP sent successfully',
      demoOtp: otp // For demo purposes only
    })
  } catch (error) {
    console.log(`Error resending OTP: ${error}`)
    return c.json({ success: false, error: 'Failed to resend OTP' }, 500)
  }
})

export default app