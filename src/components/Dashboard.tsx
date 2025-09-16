import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, User, Phone, CreditCard, Calendar, Trophy, Users, Target, Medal, MapPin, Clock, Download, FileText, Settings, Video, AlertTriangle, Shield, DollarSign, Building, LogOut, Bell } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';
import { PersonalAIChatbot } from './PersonalAIChatbot';
import { PerformanceImprovementCommunity } from './PerformanceImprovementCommunity';
import { LanguageSelector, useLanguage } from './LanguageSelector';

interface UserData {
  name: string;
  phoneNumber: string;
  verifiedAt: number;
}

interface DashboardProps {
  userData: UserData;
  onLogout: () => void;
  onRecordVideo: () => void;
  onTechnicalComplaint: () => void;
  onAnonymousReport: () => void;
  onViewBudget: () => void;
  onTrackReports: () => void;
  onSportsFacilities: () => void;
  onLeaderboard: () => void;
  onSportsCommunity: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ userData, onLogout, onRecordVideo, onTechnicalComplaint, onAnonymousReport, onViewBudget, onTrackReports, onSportsFacilities, onLeaderboard, onSportsCommunity }) => {
  const { translate } = useLanguage();
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const sportsPrograms = [
    { 
      name: 'Cricket Training Academy', 
      category: 'Team Sports', 
      slots: 25, 
      location: 'Delhi Sports Complex',
      duration: '6 months',
      level: 'Intermediate',
      fee: '₹15,000'
    },
    { 
      name: 'Swimming Development Program', 
      category: 'Individual Sports', 
      slots: 15, 
      location: 'Aquatic Center Mumbai',
      duration: '4 months',
      level: 'Beginner',
      fee: '₹12,000'
    },
    { 
      name: 'Football Excellence Center', 
      category: 'Team Sports', 
      slots: 30, 
      location: 'Bangalore Football Ground',
      duration: '8 months',
      level: 'Advanced',
      fee: '₹20,000'
    },
    { 
      name: 'Badminton Coaching Program', 
      category: 'Individual Sports', 
      slots: 20, 
      location: 'Hyderabad Sports Hub',
      duration: '5 months',
      level: 'All Levels',
      fee: '₹10,000'
    },
  ];

  const achievements = [
    { title: 'Profile Verified', description: 'Identity confirmed', icon: CheckCircle, color: 'text-green-600', bgColor: 'bg-green-50' },
    { title: 'Sports Portal Member', description: 'Enrolled successfully', icon: Medal, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { title: 'Ready for Training', description: 'All set to apply', icon: Trophy, color: 'text-orange-600', bgColor: 'bg-orange-50' },
  ];

  const dashboardActions = [
    {
      title: 'Record Performance Video',
      description: 'Select activity and record performance with AI analysis',
      icon: Video,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      badge: null
    },
    {
      title: 'File Technical Complaint',
      description: 'Report technical issues with the system',
      icon: Settings,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
      badge: null
    },
    {
      title: 'Submit Anonymous Report',
      description: 'Report misconduct or irregularities anonymously',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      badge: null
    },
    {
      title: 'Sports Excellence Community',
      description: 'Connect with coaches and athletes, share progress and get guidance',
      icon: Users,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      badge: 'NEW'
    },
    {
      title: 'Track Anonymous Reports',
      description: 'Check the status of your submitted anonymous reports',
      icon: Target,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
      badge: null
    },
    {
      title: 'View Budget Information',
      description: 'Transparency in sports budget allocation',
      icon: DollarSign,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      badge: null
    },
    {
      title: 'Sports Facilities',
      description: 'Find and book nearby sports facilities',
      icon: Building,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      badge: null
    },
    {
      title: 'View Leaderboard',
      description: 'See top performers in your sport',
      icon: Trophy,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      badge: null
    }
  ];

  return (
    <div 
      className="min-h-screen bg-gray-50 overflow-auto relative"
      style={{
        backgroundImage: `linear-gradient(rgba(249, 250, 251, 0.95), rgba(249, 250, 251, 0.95)), url('https://images.unsplash.com/photo-1660058550844-02d4eaa79667?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMHNwb3J0cyUyMHBhdHRlcm4lMjBibHVlJTIwb3JhbmdlfGVufDF8fHx8MTc1Nzg1Mjc2Mnww&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Government Header */}
      <div className="bg-white/95 backdrop-blur-md shadow-sm border-b-4 border-orange-500 relative z-10">
        {/* Top Government Banner */}
        <div className="bg-gradient-to-r from-orange-500 via-white to-green-600 py-2">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">🇮🇳</div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-800">{translate('Government of India')}</p>
                <p className="text-xs text-gray-600">{translate('Ministry of Youth Affairs and Sports')}</p>
              </div>
              <div className="text-2xl">🏆</div>
            </div>
          </div>
        </div>
        
        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={lakshyaLogo}
                alt="LAKSHYA Sports Portal"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{translate('Sports Athlete Portal')}</h1>
                <p className="text-sm text-gray-600">{translate('Welcome')}, {userData.name}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-xs text-green-600 font-medium">{translate('Verified Athlete')}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <LanguageSelector />
              <Button variant="outline" size="sm" className="border-gray-300">
                <Bell className="h-4 w-4 mr-2" />
                {translate('Notifications')}
              </Button>
              <Button onClick={onLogout} variant="outline" size="sm" className="border-red-300 text-red-600 hover:bg-red-50">
                <LogOut className="h-4 w-4 mr-2" />
                {translate('Logout')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 pb-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-blue-50/90 to-indigo-50/90 border-blue-200 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">{translate('Dashboard')}</h2>
                  <p className="text-gray-600">Access sports programs, facilities, and government services</p>
                  <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {translate('Last Login')}: {formatDate(userData.verifiedAt)}
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-1" />
                      {userData.phoneNumber}
                    </div>
                  </div>
                </div>
                <div className="text-6xl opacity-20">🏆</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        {userData.primarySport && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Athlete Profile</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-white border-gray-200">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">{userData.weight || '--'}</p>
                  <p className="text-sm text-gray-500">{translate('Weight (kg)')}</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-gray-200">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">{userData.height || '--'}</p>
                  <p className="text-sm text-gray-500">{translate('Height (cm)')}</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-gray-200">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-orange-600">{userData.dateOfBirth ? new Date().getFullYear() - new Date(userData.dateOfBirth).getFullYear() : '--'}</p>
                  <p className="text-sm text-gray-500">{translate('Age (years)')}</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-gray-200">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-purple-600">{userData.primarySport || '--'}</p>
                  <p className="text-sm text-gray-500">{translate('Primary Sport')}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Services Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{translate('Government Services')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardActions.map((action, index) => (
              <Card 
                key={index} 
                className="bg-white border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer group relative"
                onClick={() => {
                  if (action.title === 'Record Performance Video') {
                    onRecordVideo();
                  } else if (action.title === 'File Technical Complaint') {
                    onTechnicalComplaint();
                  } else if (action.title === 'Submit Anonymous Report') {
                    onAnonymousReport();
                  } else if (action.title === 'Sports Excellence Community') {
                    onSportsCommunity();
                  } else if (action.title === 'View Budget Information') {
                    onViewBudget();
                  } else if (action.title === 'Track Anonymous Reports') {
                    onTrackReports();
                  } else if (action.title === 'Sports Facilities') {
                    onSportsFacilities();
                  } else if (action.title === 'View Leaderboard') {
                    onLeaderboard();
                  }
                }}
              >
                {action.badge && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-orange-500 text-white text-xs px-2 py-1">
                      {action.badge}
                    </Badge>
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${action.bgColor} border ${action.borderColor} flex-shrink-0`}>
                      <action.icon className={`h-6 w-6 ${action.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">{translate(action.title)}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{action.description}</p>
                      <div className="mt-3">
                        <span className="text-xs text-blue-600 font-medium hover:underline">Access Service →</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-6 mt-8">
          <div className="text-center text-sm text-gray-500">
            <p>© 2025 Government of India - Ministry of Youth Affairs and Sports</p>
            <p className="mt-1">National Sports Portal • All Rights Reserved</p>
          </div>
        </div>
      </div>

      {/* AI Chatbot */}
      <PersonalAIChatbot />
    </div>
  );
};