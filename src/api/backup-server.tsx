// Backup API server for local development
// This provides the same endpoints as the Supabase function

const storage = new Map();

export const handleRequest = async (endpoint: string, method: string, body?: any) => {
  try {
    switch (endpoint) {
      case '/send-otp':
        return await sendOtp(body);
      case '/verify-otp':
        return await verifyOtp(body);
      case '/verify-aadhaar':
        return await verifyAadhaar(body);
      case '/complete-profile':
        return await completeProfile(body);
      case '/submit-performance':
        return await submitPerformance(body);
      case '/resend-otp':
        return await resendOtp(body);
      default:
        return { success: false, error: 'Endpoint not found' };
    }
  } catch (error) {
    return { success: false, error: 'Server error' };
  }
};

const sendOtp = async (data: any) => {
  const { phoneNumber } = data;
  
  if (!phoneNumber || phoneNumber.length !== 10) {
    return { success: false, error: 'Valid 10-digit phone number is required' };
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  const otpData = {
    otp,
    phoneNumber,
    createdAt: Date.now(),
    expiresAt: Date.now() + (5 * 60 * 1000),
    verified: false
  };
  
  storage.set(`otp_${phoneNumber}`, otpData);
  
  return { 
    success: true, 
    message: 'OTP sent successfully',
    demoOtp: otp
  };
};

const verifyOtp = async (data: any) => {
  const { phoneNumber, otp } = data;
  
  if (!phoneNumber || !otp) {
    return { success: false, error: 'Phone number and OTP are required' };
  }

  const storedOtpData = storage.get(`otp_${phoneNumber}`);
  
  if (!storedOtpData) {
    return { success: false, error: 'OTP not found. Please request a new OTP.' };
  }

  if (Date.now() > storedOtpData.expiresAt) {
    storage.delete(`otp_${phoneNumber}`);
    return { success: false, error: 'OTP has expired. Please request a new OTP.' };
  }

  if (storedOtpData.otp !== otp) {
    return { success: false, error: 'Invalid OTP. Please try again.' };
  }

  storedOtpData.verified = true;
  storage.set(`otp_${phoneNumber}`, storedOtpData);

  return { 
    success: true, 
    message: 'OTP verified successfully' 
  };
};

const verifyAadhaar = async (data: any) => {
  const { phoneNumber, aadhaarNumber, name } = data;
  
  if (!phoneNumber || !aadhaarNumber || !name) {
    return { success: false, error: 'Phone number, Aadhaar number, and name are required' };
  }

  const storedOtpData = storage.get(`otp_${phoneNumber}`);
  if (!storedOtpData || !storedOtpData.verified) {
    return { success: false, error: 'Phone number not verified. Please verify OTP first.' };
  }

  if (aadhaarNumber.length !== 12) {
    return { success: false, error: 'Invalid Aadhaar number format' };
  }

  const userData = {
    name,
    phoneNumber,
    aadhaarNumber,
    verifiedAt: Date.now(),
    status: 'verified'
  };

  const userId = `user_${phoneNumber}_${Date.now()}`;
  storage.set(userId, userData);
  storage.set(`user_phone_${phoneNumber}`, userId);

  return { 
    success: true, 
    message: 'Aadhaar verified successfully',
    userData: {
      name: userData.name,
      phoneNumber: userData.phoneNumber,
      verifiedAt: userData.verifiedAt
    }
  };
};

const completeProfile = async (data: any) => {
  const { phoneNumber, name, dateOfBirth, gender, weight, height, primarySport } = data;
  
  if (!phoneNumber || !name || !dateOfBirth || !gender || !weight || !height || !primarySport) {
    return { success: false, error: 'All profile fields are required' };
  }

  const userId = storage.get(`user_phone_${phoneNumber}`);
  if (!userId) {
    return { success: false, error: 'User not found' };
  }

  const existingUserData = storage.get(userId);
  if (!existingUserData) {
    return { success: false, error: 'User data not found' };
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
  };

  storage.set(userId, updatedUser);

  return { 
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
  };
};

const submitPerformance = async (data: any) => {
  const { phoneNumber, performanceData } = data;
  
  if (!phoneNumber) {
    return { success: false, error: 'Phone number is required' };
  }

  const userId = storage.get(`user_phone_${phoneNumber}`);
  if (!userId) {
    return { success: false, error: 'User not found' };
  }

  const existingUserData = storage.get(userId);
  if (!existingUserData) {
    return { success: false, error: 'User data not found' };
  }

  const performanceEntry = {
    data: performanceData,
    timestamp: Date.now(),
    sport: existingUserData.primarySport
  };

  const performanceHistoryKey = `performance_${userId}`;
  const existingHistory = storage.get(performanceHistoryKey) || [];
  
  existingHistory.push(performanceEntry);
  storage.set(performanceHistoryKey, existingHistory);

  const updatedUser = {
    ...existingUserData,
    performanceData,
    lastPerformanceUpdate: Date.now(),
    performanceSubmitted: true
  };

  storage.set(userId, updatedUser);

  return { 
    success: true, 
    message: 'Performance data submitted successfully'
  };
};

const resendOtp = async (data: any) => {
  const { phoneNumber } = data;
  
  if (!phoneNumber || phoneNumber.length !== 10) {
    return { success: false, error: 'Valid 10-digit phone number is required' };
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  const otpData = {
    otp,
    phoneNumber,
    createdAt: Date.now(),
    expiresAt: Date.now() + (5 * 60 * 1000),
    verified: false
  };
  
  storage.set(`otp_${phoneNumber}`, otpData);
  
  return { 
    success: true, 
    message: 'New OTP sent successfully',
    demoOtp: otp
  };
};