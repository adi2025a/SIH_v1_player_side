import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { X, ArrowLeft, Calendar, Trophy, Video, Target, Activity, TrendingUp, Clock } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';

interface LeaderboardProps {
  onClose: () => void;
  userSport?: string;
}

interface VideoPerformance {
  id: string;
  date: string;
  score: number;
  metrics: {
    [key: string]: number | string;
  };
  duration: string;
  aiConfidence: number;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  performance: string;
  avatar: string;
  age: number;
  location: string;
  totalVideos: number;
  videoHistory: VideoPerformance[];
  monthlyStats: {
    month: string;
    avgScore: number;
    videosUploaded: number;
  }[];
}

interface SportLeaderboard {
  sport: string;
  metric: string;
  entries: LeaderboardEntry[];
  userPosition: {
    rank: number;
    score: number;
  };
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onClose, userSport }) => {
  const [selectedSport, setSelectedSport] = useState(userSport || 'Cricket');
  const [selectedPlayer, setSelectedPlayer] = useState<LeaderboardEntry | null>(null);

  const leaderboardData: Record<string, SportLeaderboard> = {
    Cricket: {
      sport: 'Cricket',
      metric: 'Strike Rate',
      entries: [
        { 
          rank: 1, 
          name: 'Rohit Sharma', 
          score: 158.33, 
          performance: '95 runs in 60 balls', 
          avatar: '🏏',
          age: 24,
          location: 'Mumbai, Maharashtra',
          totalVideos: 47,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-10',
              score: 165.22,
              metrics: { 'Runs Scored': 76, 'Balls Faced': 46, 'Boundaries': 8, 'Sixes': 3 },
              duration: '2:34',
              aiConfidence: 94
            },
            {
              id: '2',
              date: '2025-01-08',
              score: 158.33,
              metrics: { 'Runs Scored': 95, 'Balls Faced': 60, 'Boundaries': 10, 'Sixes': 4 },
              duration: '3:12',
              aiConfidence: 96
            },
            {
              id: '3',
              date: '2025-01-05',
              score: 142.86,
              metrics: { 'Runs Scored': 50, 'Balls Faced': 35, 'Boundaries': 6, 'Sixes': 1 },
              duration: '1:58',
              aiConfidence: 92
            },
            {
              id: '4',
              date: '2025-01-03',
              score: 155.56,
              metrics: { 'Runs Scored': 70, 'Balls Faced': 45, 'Boundaries': 7, 'Sixes': 2 },
              duration: '2:45',
              aiConfidence: 93
            },
            {
              id: '5',
              date: '2024-12-30',
              score: 150.00,
              metrics: { 'Runs Scored': 60, 'Balls Faced': 40, 'Boundaries': 5, 'Sixes': 2 },
              duration: '2:18',
              aiConfidence: 91
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 158.33, videosUploaded: 12 },
            { month: 'Dec 2024', avgScore: 152.40, videosUploaded: 15 },
            { month: 'Nov 2024', avgScore: 149.20, videosUploaded: 20 }
          ]
        },
        { 
          rank: 2, 
          name: 'Virat Kohli', 
          score: 158.18, 
          performance: '87 runs in 55 balls', 
          avatar: '🏏',
          age: 26,
          location: 'Delhi, NCR',
          totalVideos: 52,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-09',
              score: 158.18,
              metrics: { 'Runs Scored': 87, 'Balls Faced': 55, 'Boundaries': 9, 'Sixes': 3 },
              duration: '2:58',
              aiConfidence: 95
            },
            {
              id: '2',
              date: '2025-01-07',
              score: 145.45,
              metrics: { 'Runs Scored': 80, 'Balls Faced': 55, 'Boundaries': 8, 'Sixes': 2 },
              duration: '3:05',
              aiConfidence: 93
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 158.18, videosUploaded: 8 },
            { month: 'Dec 2024', avgScore: 155.30, videosUploaded: 18 },
            { month: 'Nov 2024', avgScore: 151.80, videosUploaded: 26 }
          ]
        },
        { 
          rank: 3, 
          name: 'MS Dhoni', 
          score: 150.00, 
          performance: '78 runs in 52 balls', 
          avatar: '🏏',
          age: 28,
          location: 'Chennai, Tamil Nadu',
          totalVideos: 38,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-08',
              score: 150.00,
              metrics: { 'Runs Scored': 78, 'Balls Faced': 52, 'Boundaries': 6, 'Sixes': 4 },
              duration: '2:42',
              aiConfidence: 97
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 150.00, videosUploaded: 5 },
            { month: 'Dec 2024', avgScore: 148.60, videosUploaded: 12 },
            { month: 'Nov 2024', avgScore: 146.20, videosUploaded: 21 }
          ]
        },
        { 
          rank: 4, 
          name: 'KL Rahul', 
          score: 150.00, 
          performance: '72 runs in 48 balls', 
          avatar: '🏏',
          age: 25,
          location: 'Bangalore, Karnataka',
          totalVideos: 41,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-09',
              score: 150.00,
              metrics: { 'Runs Scored': 72, 'Balls Faced': 48, 'Boundaries': 7, 'Sixes': 3 },
              duration: '2:28',
              aiConfidence: 94
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 150.00, videosUploaded: 6 },
            { month: 'Dec 2024', avgScore: 147.80, videosUploaded: 14 },
            { month: 'Nov 2024', avgScore: 145.60, videosUploaded: 21 }
          ]
        }
      ],
      userPosition: { rank: 127, score: 127.58 }
    },
    Football: {
      sport: 'Football',
      metric: 'Goals Per Match',
      entries: [
        { 
          rank: 1, 
          name: 'Sunil Chhetri', 
          score: 2.4, 
          performance: '12 goals in 5 matches', 
          avatar: '⚽',
          age: 27,
          location: 'Goa',
          totalVideos: 35,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-10',
              score: 2.4,
              metrics: { 'Goals': 12, 'Matches': 5, 'Assists': 3, 'Shots': 24 },
              duration: '3:45',
              aiConfidence: 92
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 2.4, videosUploaded: 8 },
            { month: 'Dec 2024', avgScore: 2.1, videosUploaded: 12 },
            { month: 'Nov 2024', avgScore: 1.9, videosUploaded: 15 }
          ]
        },
        { 
          rank: 2, 
          name: 'Manvir Singh', 
          score: 1.8, 
          performance: '9 goals in 5 matches', 
          avatar: '⚽',
          age: 23,
          location: 'Punjab',
          totalVideos: 28,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-09',
              score: 1.8,
              metrics: { 'Goals': 9, 'Matches': 5, 'Assists': 2, 'Shots': 18 },
              duration: '3:12',
              aiConfidence: 89
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 1.8, videosUploaded: 6 },
            { month: 'Dec 2024', avgScore: 1.6, videosUploaded: 10 },
            { month: 'Nov 2024', avgScore: 1.4, videosUploaded: 12 }
          ]
        },
        { 
          rank: 3, 
          name: 'Liston Colaco', 
          score: 1.6, 
          performance: '8 goals in 5 matches', 
          avatar: '⚽',
          age: 24,
          location: 'West Bengal',
          totalVideos: 32,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-08',
              score: 1.6,
              metrics: { 'Goals': 8, 'Matches': 5, 'Assists': 4, 'Shots': 20 },
              duration: '2:58',
              aiConfidence: 91
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 1.6, videosUploaded: 7 },
            { month: 'Dec 2024', avgScore: 1.5, videosUploaded: 11 },
            { month: 'Nov 2024', avgScore: 1.3, videosUploaded: 14 }
          ]
        },
        { 
          rank: 4, 
          name: 'Brandon Fernandes', 
          score: 1.4, 
          performance: '7 goals in 5 matches', 
          avatar: '⚽',
          age: 26,
          location: 'Goa',
          totalVideos: 29,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-07',
              score: 1.4,
              metrics: { 'Goals': 7, 'Matches': 5, 'Assists': 5, 'Shots': 16 },
              duration: '3:22',
              aiConfidence: 88
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 1.4, videosUploaded: 5 },
            { month: 'Dec 2024', avgScore: 1.3, videosUploaded: 9 },
            { month: 'Nov 2024', avgScore: 1.2, videosUploaded: 15 }
          ]
        }
      ],
      userPosition: { rank: 89, score: 0.8 }
    },
    Badminton: {
      sport: 'Badminton',
      metric: 'Win Percentage',
      entries: [
        { 
          rank: 1, 
          name: 'PV Sindhu', 
          score: 94.5, 
          performance: '17 wins out of 18 matches', 
          avatar: '🏸',
          age: 22,
          location: 'Hyderabad, Telangana',
          totalVideos: 44,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-10',
              score: 94.5,
              metrics: { 'Wins': 17, 'Total Matches': 18, 'Sets Won': 34, 'Points': 612 },
              duration: '4:15',
              aiConfidence: 96
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 94.5, videosUploaded: 10 },
            { month: 'Dec 2024', avgScore: 92.8, videosUploaded: 15 },
            { month: 'Nov 2024', avgScore: 91.2, videosUploaded: 19 }
          ]
        },
        { 
          rank: 2, 
          name: 'Saina Nehwal', 
          score: 91.2, 
          performance: '15 wins out of 16 matches', 
          avatar: '🏸',
          age: 25,
          location: 'Haryana',
          totalVideos: 39,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-09',
              score: 91.2,
              metrics: { 'Wins': 15, 'Total Matches': 16, 'Sets Won': 30, 'Points': 548 },
              duration: '3:58',
              aiConfidence: 94
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 91.2, videosUploaded: 8 },
            { month: 'Dec 2024', avgScore: 89.6, videosUploaded: 13 },
            { month: 'Nov 2024', avgScore: 88.1, videosUploaded: 18 }
          ]
        },
        { 
          rank: 3, 
          name: 'Kidambi Srikanth', 
          score: 88.9, 
          performance: '16 wins out of 18 matches', 
          avatar: '🏸',
          age: 26,
          location: 'Andhra Pradesh',
          totalVideos: 42,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-08',
              score: 88.9,
              metrics: { 'Wins': 16, 'Total Matches': 18, 'Sets Won': 32, 'Points': 576 },
              duration: '4:05',
              aiConfidence: 93
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 88.9, videosUploaded: 9 },
            { month: 'Dec 2024', avgScore: 87.3, videosUploaded: 14 },
            { month: 'Nov 2024', avgScore: 85.7, videosUploaded: 19 }
          ]
        },
        { 
          rank: 4, 
          name: 'HS Prannoy', 
          score: 85.7, 
          performance: '12 wins out of 14 matches', 
          avatar: '🏸',
          age: 24,
          location: 'Kerala',
          totalVideos: 36,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-07',
              score: 85.7,
              metrics: { 'Wins': 12, 'Total Matches': 14, 'Sets Won': 24, 'Points': 432 },
              duration: '3:42',
              aiConfidence: 92
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 85.7, videosUploaded: 7 },
            { month: 'Dec 2024', avgScore: 84.1, videosUploaded: 12 },
            { month: 'Nov 2024', avgScore: 82.5, videosUploaded: 17 }
          ]
        }
      ],
      userPosition: { rank: 156, score: 76.3 }
    },
    Swimming: {
      sport: 'Swimming',
      metric: 'Best Time (100m)',
      entries: [
        { 
          rank: 1, 
          name: 'Srihari Nataraj', 
          score: 48.33, 
          performance: '48.33s - 100m Backstroke', 
          avatar: '🏊',
          age: 23,
          location: 'Bangalore, Karnataka',
          totalVideos: 31,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-10',
              score: 48.33,
              metrics: { 'Time': '48.33s', 'Stroke': 'Backstroke', 'Distance': '100m', 'Laps': 4 },
              duration: '1:52',
              aiConfidence: 98
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 48.33, videosUploaded: 6 },
            { month: 'Dec 2024', avgScore: 48.89, videosUploaded: 11 },
            { month: 'Nov 2024', avgScore: 49.22, videosUploaded: 14 }
          ]
        },
        { 
          rank: 2, 
          name: 'Kushagra Rawat', 
          score: 49.42, 
          performance: '49.42s - 100m Freestyle', 
          avatar: '🏊',
          age: 24,
          location: 'Delhi, NCR',
          totalVideos: 28,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-09',
              score: 49.42,
              metrics: { 'Time': '49.42s', 'Stroke': 'Freestyle', 'Distance': '100m', 'Laps': 4 },
              duration: '1:45',
              aiConfidence: 97
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 49.42, videosUploaded: 5 },
            { month: 'Dec 2024', avgScore: 49.88, videosUploaded: 10 },
            { month: 'Nov 2024', avgScore: 50.15, videosUploaded: 13 }
          ]
        },
        { 
          rank: 3, 
          name: 'Sajan Prakash', 
          score: 51.88, 
          performance: '51.88s - 100m Butterfly', 
          avatar: '🏊',
          age: 25,
          location: 'Kerala',
          totalVideos: 33,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-08',
              score: 51.88,
              metrics: { 'Time': '51.88s', 'Stroke': 'Butterfly', 'Distance': '100m', 'Laps': 4 },
              duration: '1:58',
              aiConfidence: 95
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 51.88, videosUploaded: 7 },
            { month: 'Dec 2024', avgScore: 52.34, videosUploaded: 12 },
            { month: 'Nov 2024', avgScore: 52.76, videosUploaded: 14 }
          ]
        },
        { 
          rank: 4, 
          name: 'Advait Page', 
          score: 52.14, 
          performance: '52.14s - 100m Freestyle', 
          avatar: '🏊',
          age: 22,
          location: 'Mumbai, Maharashtra',
          totalVideos: 26,
          videoHistory: [
            {
              id: '1',
              date: '2025-01-07',
              score: 52.14,
              metrics: { 'Time': '52.14s', 'Stroke': 'Freestyle', 'Distance': '100m', 'Laps': 4 },
              duration: '1:48',
              aiConfidence: 96
            }
          ],
          monthlyStats: [
            { month: 'Jan 2025', avgScore: 52.14, videosUploaded: 4 },
            { month: 'Dec 2024', avgScore: 52.67, videosUploaded: 9 },
            { month: 'Nov 2024', avgScore: 53.12, videosUploaded: 13 }
          ]
        }
      ],
      userPosition: { rank: 73, score: 58.45 }
    }
  };

  const currentLeaderboard = leaderboardData[selectedSport] || leaderboardData['Cricket'];
  const sports = Object.keys(leaderboardData);

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { color: 'bg-yellow-500' };
    if (rank === 2) return { color: 'bg-gray-400' };
    if (rank === 3) return { color: 'bg-amber-600' };
    return { color: 'bg-blue-500' };
  };

  const formatScore = (score: number, sport: string) => {
    if (sport === 'Swimming') return `${score}s`;
    if (sport === 'Badminton') return `${score}%`;
    return score.toString();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const handlePlayerClick = (player: LeaderboardEntry) => {
    setSelectedPlayer(player);
  };

  const handleBackToLeaderboard = () => {
    setSelectedPlayer(null);
  };

  if (selectedPlayer) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
          {/* Player Detail Header */}
          <div className="bg-gradient-to-r from-blue-50 to-orange-50 border-b-2 border-orange-500 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={lakshyaLogo}
                  alt="LAKSHYA Sports Portal"
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Player Performance Details</h2>
                  <p className="text-blue-600 font-medium text-sm">Ministry of Youth Affairs and Sports</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" onClick={handleBackToLeaderboard} className="hover:bg-white/50">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
                <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-white/50">
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
            {/* Player Info Card */}
            <Card className="mb-6 border-l-4 border-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{selectedPlayer.avatar}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedPlayer.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <span>Rank #{selectedPlayer.rank} in {currentLeaderboard.sport}</span>
                        <span>•</span>
                        <span>Age: {selectedPlayer.age}</span>
                        <span>•</span>
                        <span>{selectedPlayer.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">
                      {formatScore(selectedPlayer.score, currentLeaderboard.sport)}
                    </div>
                    <p className="text-sm text-gray-600">{currentLeaderboard.metric}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{selectedPlayer.totalVideos}</div>
                    <p className="text-sm text-gray-600">Total Videos</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{selectedPlayer.videoHistory.length}</div>
                    <p className="text-sm text-gray-600">Recent Videos</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {selectedPlayer.videoHistory.reduce((sum, video) => sum + video.aiConfidence, 0) / selectedPlayer.videoHistory.length}%
                    </div>
                    <p className="text-sm text-gray-600">Avg AI Confidence</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Video History */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Video className="h-5 w-5 mr-2 text-blue-600" />
                    Video Performance History
                  </CardTitle>
                </CardHeader>
                <CardContent className="max-h-96 overflow-y-auto">
                  <div className="space-y-4">
                    {selectedPlayer.videoHistory.map((video, index) => (
                      <div key={video.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                              #{selectedPlayer.videoHistory.length - index}
                            </Badge>
                            <span className="text-sm text-gray-600">{formatDate(video.date)}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-blue-600">
                              {formatScore(video.score, currentLeaderboard.sport)}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {Object.entries(video.metrics).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-600">{key}:</span>
                              <span className="font-medium">{value}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-300">
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <Clock className="h-3 w-3" />
                            <span>{video.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Activity className="h-3 w-3 text-green-600" />
                            <span className="text-xs text-green-600">{video.aiConfidence}% AI Confidence</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Monthly Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                    Monthly Performance Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedPlayer.monthlyStats.map((stat, index) => (
                      <div key={stat.month} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-gray-500" />
                            <span className="font-medium text-gray-900">{stat.month}</span>
                          </div>
                          <Badge 
                            variant={index === 0 ? "default" : "secondary"}
                            className={index === 0 ? "bg-green-600" : ""}
                          >
                            {index === 0 ? "Current" : "Past"}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-xl font-bold text-blue-600">
                              {formatScore(stat.avgScore, currentLeaderboard.sport)}
                            </div>
                            <p className="text-sm text-gray-600">Avg {currentLeaderboard.metric}</p>
                          </div>
                          <div>
                            <div className="text-xl font-bold text-orange-600">{stat.videosUploaded}</div>
                            <p className="text-sm text-gray-600">Videos Uploaded</p>
                          </div>
                        </div>
                        
                        {index > 0 && (
                          <div className="mt-2 pt-2 border-t border-gray-300">
                            <div className="flex items-center space-x-2 text-sm">
                              <TrendingUp className="h-3 w-3 text-green-600" />
                              <span className="text-green-600">
                                +{(selectedPlayer.monthlyStats[0].avgScore - stat.avgScore).toFixed(2)} improvement
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('https://images.unsplash.com/photo-1514820720301-4c4790309f46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBsZWFkZXJib2FyZCUyMHJhbmtpbmclMjB0cm9waHklMjBjb21wZXRpdGlvbiUyMHdpbm5lcnN8ZW58MXx8fHwxNzU3ODUyODE1fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Government Header */}
        <div className="bg-gradient-to-r from-blue-50 to-orange-50 border-b-2 border-orange-500 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={lakshyaLogo}
                alt="LAKSHYA Sports Portal"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold text-gray-900">Performance Leaderboard</h2>
                <p className="text-blue-600 font-medium text-sm">Ministry of Youth Affairs and Sports</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-white/50">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {/* Sport Title */}
          <div className="mb-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900">Performance Leaderboard - {currentLeaderboard.sport}</h3>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-2 rounded"></div>
          </div>

          {/* Top 4 Performers */}
          <div className="space-y-4 mb-8">
            {currentLeaderboard.entries.map((entry) => {
              const rankBadge = getRankBadge(entry.rank);
              return (
                <div 
                  key={entry.rank}
                  className="bg-white rounded-lg p-4 flex items-center justify-between shadow-md border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer hover:bg-blue-50"
                  onClick={() => handlePlayerClick(entry)}
                >
                  <div className="flex items-center space-x-4">
                    {/* Rank Badge */}
                    <div className={`w-10 h-10 rounded-full ${rankBadge.color} flex items-center justify-center text-white font-bold shadow-md`}>
                      {entry.rank === 1 && '🥇'}
                      {entry.rank === 2 && '🥈'}
                      {entry.rank === 3 && '🥉'}
                      {entry.rank > 3 && entry.rank}
                    </div>
                    
                    {/* Player Info */}
                    <div>
                      <h4 className="font-semibold text-gray-900">{entry.name}</h4>
                      <p className="text-sm text-gray-600">{entry.performance}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {entry.totalVideos} videos
                        </Badge>
                        <span className="text-xs text-gray-500">Click for details →</span>
                      </div>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <div className="text-xl font-bold text-blue-600">
                      {formatScore(entry.score, currentLeaderboard.sport)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Your Position */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border-2 border-green-200">
            <h3 className="text-lg font-semibold mb-4 text-green-800 flex items-center">
              <span className="mr-2">🏆</span>
              Your Position
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg text-gray-900">Rank #{currentLeaderboard.userPosition.rank} in {currentLeaderboard.sport}</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-green-600">
                  Score: {formatScore(currentLeaderboard.userPosition.score, currentLeaderboard.sport)}
                </div>
              </div>
            </div>
          </div>

          {/* Sport Selection */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Sport Category:</label>
            <Select value={selectedSport} onValueChange={setSelectedSport}>
              <SelectTrigger className="w-full bg-white border-gray-300 hover:border-blue-500 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300">
                {sports.map((sport) => (
                  <SelectItem key={sport} value={sport} className="text-gray-900 focus:bg-blue-50">
                    {sport}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
};