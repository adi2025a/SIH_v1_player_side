import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Avatar } from './ui/avatar';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  X, 
  Users, 
  Play, 
  Heart, 
  MessageSquare, 
  Share2, 
  Star, 
  Trophy, 
  Target, 
  TrendingUp,
  Calendar,
  Clock,
  User,
  Send,
  Upload,
  Image as ImageIcon,
  Video,
  BookOpen
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PerformanceImprovementCommunityProps {
  onClose: () => void;
}

export const PerformanceImprovementCommunity: React.FC<PerformanceImprovementCommunityProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('discussions');
  const [newPostText, setNewPostText] = useState('');
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const coaches = [
    {
      id: 1,
      name: 'Coach Rajesh Kumar',
      specialization: 'Cricket Batting',
      rating: 4.9,
      students: 156,
      experience: '15 years',
      avatar: '👨‍🏫',
      verified: true,
      location: 'Delhi'
    },
    {
      id: 2,
      name: 'Coach Priya Sharma',
      specialization: 'Swimming Technique',
      rating: 4.8,
      students: 89,
      experience: '12 years',
      avatar: '👩‍🏫',
      verified: true,
      location: 'Mumbai'
    },
    {
      id: 3,
      name: 'Coach Arjun Singh',
      specialization: 'Football Training',
      rating: 4.7,
      students: 203,
      experience: '18 years',
      avatar: '👨‍💼',
      verified: true,
      location: 'Bangalore'
    }
  ];

  const posts = [
    {
      id: 1,
      author: 'Rohit Sharma',
      avatar: '🏏',
      time: '2 hours ago',
      sport: 'Cricket',
      type: 'video',
      title: 'Improving My Cover Drive Technique',
      content: 'Been working on my cover drive based on Coach Kumar\'s feedback. Here\'s my latest practice session. Looking for more tips to improve timing.',
      likes: 45,
      comments: 12,
      shares: 8,
      tags: ['batting', 'technique', 'practice'],
      hasVideo: true,
      coachResponse: 'Great improvement! Focus on your front foot placement for better balance.'
    },
    {
      id: 2,
      author: 'Kavya Menon',
      avatar: '🏊‍♀️',
      time: '4 hours ago',
      sport: 'Swimming',
      type: 'image',
      title: 'Freestyle Stroke Analysis',
      content: 'Sharing my underwater stroke analysis video. Coach Priya suggested focusing on my catch phase. Any feedback from fellow swimmers?',
      likes: 32,
      comments: 8,
      shares: 5,
      tags: ['freestyle', 'technique', 'analysis'],
      hasVideo: false,
      coachResponse: 'Excellent progress! Your catch has improved significantly.'
    },
    {
      id: 3,
      author: 'Amit Patel',
      avatar: '⚽',
      time: '6 hours ago',
      sport: 'Football',
      type: 'discussion',
      title: 'Best Warm-up Routines for Match Day',
      content: 'What warm-up routines do you follow before important matches? Looking to optimize my pre-game preparation.',
      likes: 67,
      comments: 24,
      shares: 15,
      tags: ['warmup', 'preparation', 'matchday'],
      hasVideo: false,
      coachResponse: null
    }
  ];

  const guidelines = [
    {
      category: 'Training Guidelines',
      items: [
        {
          title: 'Progressive Overload Principle',
          description: 'Gradually increase training intensity, duration, or frequency to continue improving performance.',
          level: 'Beginner'
        },
        {
          title: 'Recovery and Rest',
          description: 'Plan adequate rest periods between intense training sessions for optimal adaptation.',
          level: 'Intermediate'
        },
        {
          title: 'Sport-Specific Training',
          description: 'Focus on movements and skills directly applicable to your sport.',
          level: 'Advanced'
        }
      ]
    },
    {
      category: 'Nutrition Guidelines',
      items: [
        {
          title: 'Pre-Workout Nutrition',
          description: 'Consume balanced carbohydrates 2-3 hours before training for sustained energy.',
          level: 'Beginner'
        },
        {
          title: 'Post-Workout Recovery',
          description: 'Eat protein and carbohydrates within 30 minutes post-exercise for optimal recovery.',
          level: 'Intermediate'
        },
        {
          title: 'Hydration Strategy',
          description: 'Maintain proper hydration before, during, and after training sessions.',
          level: 'Beginner'
        }
      ]
    }
  ];

  const handleLike = (postId: number) => {
    // Handle like functionality
    console.log('Liked post:', postId);
  };

  const handleShare = (postId: number) => {
    // Handle share functionality
    console.log('Shared post:', postId);
  };

  const handleNewPost = () => {
    if (newPostText.trim()) {
      console.log('New post:', newPostText);
      setNewPostText('');
    }
  };

  return (
    <div 
      className="min-h-screen bg-gray-50 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(249, 250, 251, 0.95), rgba(249, 250, 251, 0.95)), url('https://images.unsplash.com/photo-1666423489426-0c4db69512fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjb21tdW5pdHklMjBhdGhsZXRlcyUyMHRyYWluaW5nJTIwdG9nZXRoZXIlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NTc4NTI4MDF8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Header */}
      <div className="bg-white shadow-sm border-b-4 border-blue-500">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
              <div className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-blue-600" />
                <h1 className="text-xl font-semibold text-gray-900">Sports Excellence Community</h1>
                <Badge className="bg-blue-100 text-blue-800">Beta</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="discussions">Discussions</TabsTrigger>
            <TabsTrigger value="coaches">Expert Coaches</TabsTrigger>
            <TabsTrigger value="guidelines">Guidelines</TabsTrigger>
            <TabsTrigger value="live-sessions">Live Sessions</TabsTrigger>
          </TabsList>

          <div className="flex-1">
            <TabsContent value="discussions" className="mt-0">
              <div className="space-y-6">
                {/* Create New Post */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex space-x-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
                        👤
                      </div>
                      <div className="flex-1">
                        <Textarea
                          placeholder="Share your training progress, ask questions, or seek advice from the community..."
                          value={newPostText}
                          onChange={(e) => setNewPostText(e.target.value)}
                          className="min-h-[80px] mb-3"
                        />
                        <div className="flex items-center justify-between">
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <ImageIcon className="h-4 w-4 mr-2" />
                              Photo
                            </Button>
                            <Button variant="outline" size="sm">
                              <Video className="h-4 w-4 mr-2" />
                              Video
                            </Button>
                          </div>
                          <Button onClick={handleNewPost} disabled={!newPostText.trim()}>
                            <Send className="h-4 w-4 mr-2" />
                            Post
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Posts Feed */}
                {posts.map((post) => (
                  <Card key={post.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                          {post.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-semibold">{post.author}</h4>
                            <Badge variant="secondary" className="text-xs">{post.sport}</Badge>
                            <span className="text-sm text-gray-500">{post.time}</span>
                          </div>
                          
                          <h3 className="font-medium mb-2">{post.title}</h3>
                          <p className="text-gray-700 mb-3">{post.content}</p>
                          
                          {post.hasVideo && (
                            <div className="bg-gray-100 border border-gray-200 rounded-lg p-8 mb-3 flex items-center justify-center">
                              <div className="text-center">
                                <Play className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                <p className="text-sm text-gray-500">Training Video</p>
                              </div>
                            </div>
                          )}
                          
                          <div className="flex flex-wrap gap-2 mb-3">
                            {post.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                          
                          {post.coachResponse && (
                            <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-3">
                              <div className="flex items-center space-x-2 mb-1">
                                <Star className="h-4 w-4 text-blue-600" />
                                <span className="text-sm font-medium text-blue-800">Coach Feedback</span>
                              </div>
                              <p className="text-sm text-blue-700">{post.coachResponse}</p>
                            </div>
                          )}
                          
                          <div className="flex items-center space-x-6 text-gray-500">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => handleLike(post.id)}
                              className="p-0 h-auto"
                            >
                              <Heart className="h-4 w-4 mr-1" />
                              {post.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="p-0 h-auto">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              {post.comments}
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => handleShare(post.id)}
                              className="p-0 h-auto"
                            >
                              <Share2 className="h-4 w-4 mr-1" />
                              {post.shares}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="coaches" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coaches.map((coach) => (
                  <Card key={coach.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                        {coach.avatar}
                      </div>
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <h3 className="font-semibold">{coach.name}</h3>
                        {coach.verified && (
                          <Badge className="bg-blue-600 text-white text-xs px-2 py-1">Verified</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{coach.specialization}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{coach.rating}</span>
                        </div>
                        <div className="flex items-center justify-center space-x-4 text-gray-500">
                          <span>{coach.students} students</span>
                          <span>{coach.experience}</span>
                        </div>
                        <p className="text-gray-500">{coach.location}</p>
                      </div>
                      <Button className="w-full mt-4">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Connect
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="guidelines" className="mt-0">
              <div className="space-y-6">
                {guidelines.map((section) => (
                  <div key={section.category}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
                      {section.category}
                    </h3>
                    <div className="grid gap-4">
                      {section.items.map((item, index) => (
                        <Card key={index} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h4 className="font-medium">{item.title}</h4>
                                  <Badge 
                                    variant={item.level === 'Beginner' ? 'secondary' : item.level === 'Intermediate' ? 'default' : 'destructive'}
                                    className="text-xs"
                                  >
                                    {item.level}
                                  </Badge>
                                </div>
                                <p className="text-sm text-gray-600">{item.description}</p>
                              </div>
                              <Target className="h-5 w-5 text-blue-600 ml-3 flex-shrink-0" />
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="live-sessions" className="mt-0">
              <div className="space-y-6">
                <Card className="bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <h3 className="font-semibold text-red-800">Live Now</h3>
                    </div>
                    <h4 className="font-medium mb-2">Cricket Batting Masterclass with Coach Rajesh Kumar</h4>
                    <p className="text-sm text-gray-600 mb-4">Advanced techniques for power hitting and shot selection</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center"><Users className="h-4 w-4 mr-1" />156 watching</span>
                      <span className="flex items-center"><Clock className="h-4 w-4 mr-1" />Started 15 min ago</span>
                    </div>
                    <Button className="bg-red-600 hover:bg-red-700">
                      <Play className="h-4 w-4 mr-2" />
                      Join Live Session
                    </Button>
                  </CardContent>
                </Card>

                <div className="grid gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        <div className="flex-1">
                          <h4 className="font-medium">Swimming Technique Workshop</h4>
                          <p className="text-sm text-gray-600">Today at 6:00 PM with Coach Priya Sharma</p>
                        </div>
                        <Button variant="outline" size="sm">Set Reminder</Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        <div className="flex-1">
                          <h4 className="font-medium">Football Fitness Training</h4>
                          <p className="text-sm text-gray-600">Tomorrow at 7:00 AM with Coach Arjun Singh</p>
                        </div>
                        <Button variant="outline" size="sm">Set Reminder</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};