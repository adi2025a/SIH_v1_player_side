import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { User, Calendar, Activity, Loader2 } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';
import { useLanguage } from './LanguageSelector';

interface ProfileData {
  name: string;
  dateOfBirth: string;
  gender: string;
  weight: number;
  height: number;
  primarySport: string;
}

interface ProfileCompletionProps {
  initialName: string;
  onSubmit: (profileData: ProfileData) => void;
  onBack: () => void;
  loading: boolean;
  error: string | null;
}

export const ProfileCompletion: React.FC<ProfileCompletionProps> = ({ 
  initialName,
  onSubmit, 
  onBack, 
  loading, 
  error 
}) => {
  const { translate } = useLanguage();
  const [profileData, setProfileData] = useState<ProfileData>({
    name: initialName,
    dateOfBirth: '',
    gender: '',
    weight: 0,
    height: 0,
    primarySport: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onSubmit(profileData);
    }
  };

  const handleInputChange = (field: keyof ProfileData, value: string | number) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const calculateAge = (dob: string) => {
    if (!dob) return '';
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age.toString();
  };

  const sportsOptions = [
    'Cricket', 'Football', 'Basketball', 'Badminton', 'Tennis', 'Swimming', 
    'Athletics', 'Hockey', 'Volleyball', 'Table Tennis', 'Boxing', 'Wrestling',
    'Weightlifting', 'Cycling', 'Running', 'Kabaddi', 'Kho Kho'
  ];

  const isFormValid = 
    profileData.name.trim() && 
    profileData.dateOfBirth && 
    profileData.gender && 
    profileData.weight > 0 && 
    profileData.height > 0 && 
    profileData.primarySport;

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(79, 70, 229, 0.1)), url('https://images.unsplash.com/photo-1740021046738-7c79d168bcc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwc3RhZGl1bSUyMHNwb3J0cyUyMGZpZWxkJTIwYXRobGV0aWMlMjB0cmFja3xlbnwxfHx8fDE3NTc4NTI3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <Card className="w-full max-w-lg shadow-2xl bg-white/95 backdrop-blur-sm border-white/20">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <img
              src={lakshyaLogo}
              alt="LAKSHYA Sports Portal"
              className="w-16 h-16 object-contain"
            />
          </div>
          
          <CardTitle className="text-2xl text-gray-800 font-semibold">{translate('Complete Your Profile')}</CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            {translate('Provide additional information for your athlete profile')}
          </CardDescription>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto mt-3 rounded-full"></div>
        </CardHeader>
        
        <CardContent className="pt-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-700">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={profileData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Date of Birth */}
            <div className="space-y-2">
              <label htmlFor="dob" className="text-sm font-medium text-gray-700">
                Date of Birth <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="dob"
                  type="date"
                  value={profileData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  disabled={loading}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
              {profileData.dateOfBirth && (
                <p className="text-sm text-gray-600">Age: {calculateAge(profileData.dateOfBirth)} years</p>
              )}
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Gender <span className="text-red-500">*</span>
              </label>
              <Select value={profileData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                <SelectTrigger className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Weight and Height */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="weight" className="text-sm font-medium text-gray-700">
                  Weight (kg) <span className="text-red-500">*</span>
                </label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="65"
                  value={profileData.weight || ''}
                  onChange={(e) => handleInputChange('weight', parseFloat(e.target.value) || 0)}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  disabled={loading}
                  min="20"
                  max="200"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="height" className="text-sm font-medium text-gray-700">
                  Height (cm) <span className="text-red-500">*</span>
                </label>
                <Input
                  id="height"
                  type="number"
                  placeholder="170"
                  value={profileData.height || ''}
                  onChange={(e) => handleInputChange('height', parseFloat(e.target.value) || 0)}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  disabled={loading}
                  min="100"
                  max="250"
                />
              </div>
            </div>

            {/* Primary Sport */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Primary Sport <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Activity className="absolute left-3 top-3 h-4 w-4 text-gray-400 z-10" />
                <Select value={profileData.primarySport} onValueChange={(value) => handleInputChange('primarySport', value)}>
                  <SelectTrigger className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                    <SelectValue placeholder="Select your primary sport" />
                  </SelectTrigger>
                  <SelectContent>
                    {sportsOptions.map((sport) => (
                      <SelectItem key={sport} value={sport.toLowerCase()}>
                        {sport}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium" 
              disabled={!isFormValid || loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Profile...
                </>
              ) : (
                'Create Profile'
              )}
            </Button>
          </form>

          <div className="mt-6 flex justify-center">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              disabled={loading}
            >
              Back to Aadhaar
            </Button>
          </div>

          <div className="mt-4 text-center border-t pt-4">
            <p className="text-xs text-gray-400">
              Secured by Digital India Initiative
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};