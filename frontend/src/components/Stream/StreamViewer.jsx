import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { 
  Heart, 
  Users, 
  Send, 
  Settings, 
  Volume2, 
  VolumeX,
  Maximize,
  ArrowLeft,
  Crown,
  Shield,
  Gift,
  Share2,
  Eye,
  Play,
  MessageCircle
} from 'lucide-react';
import { mockChatMessages } from '../../data/mock';
import ChessBoard from '../Chess/ChessBoard';

const StreamViewer = ({ gameData, onBack }) => {
  const [chatMessages, setChatMessages] = useState(mockChatMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [viewCount, setViewCount] = useState(gameData?.viewers || 0);

  // Simulate real-time chat and viewer updates
  useEffect(() => {
    const chatInterval = setInterval(() => {
      const randomMessages = [
        'Great move!',
        'I would have played differently',
        'This position looks interesting',
        'Nice tactics!',
        'Blunder incoming?',
        'Time pressure!',
        'Beautiful combination'
      ];
      
      const randomUsers = ['ChessFan123', 'TacticMaster', 'BeginnerBob', 'QueenSacrifice', 'KnightRider'];
      
      if (Math.random() < 0.3) { // 30% chance of new message
        const newMsg = {
          id: Date.now().toString(),
          username: randomUsers[Math.floor(Math.random() * randomUsers.length)],
          message: randomMessages[Math.floor(Math.random() * randomMessages.length)],
          timestamp: Date.now(),
          isFollower: Math.random() < 0.4,
          isModerator: Math.random() < 0.1
        };
        
        setChatMessages(prev => [...prev.slice(-20), newMsg]);
      }
    }, 3000);

    const viewerInterval = setInterval(() => {
      setViewCount(prev => prev + Math.floor(Math.random() * 10) - 5);
    }, 5000);

    return () => {
      clearInterval(chatInterval);
      clearInterval(viewerInterval);
    };
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message = {
        id: Date.now().toString(),
        username: 'You',
        message: newMessage.trim(),
        timestamp: Date.now(),
        isFollower: isFollowing,
        isModerator: false
      };
      
      setChatMessages(prev => [...prev, message]);
      setNewMessage('');
    }
  };

  const formatTimeAgo = (timestamp) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    return `${Math.floor(seconds / 3600)}h`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10 ring-2 ring-green-500">
                  <AvatarImage src={gameData?.streamer?.avatar} alt={gameData?.streamer?.username} />
                  <AvatarFallback>{gameData?.streamer?.username?.[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-2">
                    <h1 className="font-semibold">{gameData?.streamer?.username}</h1>
                    <Crown className="h-4 w-4 text-yellow-500" />
                    <Badge variant="outline" className="text-xs">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-1" />
                      LIVE
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    vs {gameData?.opponent?.username} • {gameData?.gameType} • {gameData?.timeControl}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Eye className="h-4 w-4" />
                <span>{viewCount.toLocaleString()} watching</span>
              </div>
              <Button 
                variant={isFollowing ? "default" : "outline"} 
                size="sm"
                onClick={() => setIsFollowing(!isFollowing)}
              >
                <Heart className={`h-4 w-4 mr-2 ${isFollowing ? 'fill-current' : ''}`} />
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col xl:flex-row gap-6">
          {/* Main Stream Area */}
          <div className="flex-1">
            {/* Video Stream Placeholder */}
            <Card className="mb-6">
              <CardContent className="p-0">
                <div className="aspect-video bg-slate-900 rounded-t-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <div className="text-center">
                      <Play className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">Stream Video (Mock)</p>
                      <p className="text-sm text-slate-500 mt-2">Live chess streaming interface</p>
                    </div>
                  </div>
                  
                  {/* Stream Overlay */}
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <Badge variant="destructive">
                      <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                      LIVE
                    </Badge>
                    <Badge variant="outline" className="bg-black/50 text-white border-white/20">
                      {gameData?.gameType} • {gameData?.timeControl}
                    </Badge>
                  </div>
                  
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setSoundEnabled(!soundEnabled)}
                      className="bg-black/50 text-white hover:bg-black/70"
                    >
                      {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="sm" className="bg-black/50 text-white hover:bg-black/70">
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 flex items-center space-x-4 text-white">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{viewCount.toLocaleString()}</span>
                    </div>
                    <div className="text-sm opacity-75">
                      Move {gameData?.moves?.length || 8}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chess Board */}
            <ChessBoard gameData={gameData} showControls={false} />
          </div>

          {/* Chat Sidebar */}
          <div className="w-full xl:w-96">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MessageCircle className="h-5 w-5" />
                    <span>Live Chat</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {chatMessages.length} messages
                  </Badge>
                </CardTitle>
              </CardHeader>
              <Separator />
              
              {/* Chat Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="flex space-x-2 text-sm">
                      <div className="flex-shrink-0">
                        {msg.isModerator && (
                          <Shield className="h-4 w-4 text-green-500" />
                        )}
                        {!msg.isModerator && msg.isFollower && (
                          <Heart className="h-4 w-4 text-red-500" />
                        )}
                        {!msg.isModerator && !msg.isFollower && (
                          <div className="h-4 w-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline space-x-2">
                          <span 
                            className={`font-medium ${
                              msg.isModerator ? 'text-green-600' : 
                              msg.isFollower ? 'text-red-600' : 
                              'text-slate-600'
                            }`}
                          >
                            {msg.username}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTimeAgo(msg.timestamp)}
                          </span>
                        </div>
                        <p className="text-slate-800 break-words">{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              
              <Separator />
              
              {/* Chat Input */}
              <div className="p-4">
                <form onSubmit={handleSendMessage} className="flex space-x-2">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1"
                    maxLength={200}
                  />
                  <Button type="submit" size="sm" disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>Be respectful in chat</span>
                  <Button variant="ghost" size="sm" className="h-auto p-0">
                    <Gift className="h-4 w-4 mr-1" />
                    Donate
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamViewer;