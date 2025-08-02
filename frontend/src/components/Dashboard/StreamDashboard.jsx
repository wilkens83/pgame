import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { ScrollArea } from '../ui/scroll-area';
import { 
  Play, 
  Users, 
  Eye, 
  Clock, 
  Trophy, 
  Star,
  Heart,
  MessageCircle,
  Share2,
  MoreVertical,
  Crown,
  Shield
} from 'lucide-react';
import { mockLiveGames, mockFollowingStreams } from '../../data/mock';

const StreamDashboard = ({ currentUser, onSelectStream }) => {
  const [liveGames, setLiveGames] = useState(mockLiveGames);
  const [followingStreams, setFollowingStreams] = useState(mockFollowingStreams);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveGames(prev => prev.map(game => ({
        ...game,
        viewers: game.viewers + Math.floor(Math.random() * 10) - 5,
        whiteTime: game.currentTurn === 'white' ? Math.max(0, game.whiteTime - 1) : game.whiteTime,
        blackTime: game.currentTurn === 'black' ? Math.max(0, game.blackTime - 1) : game.blackTime
      })));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeControlBadgeColor = (timeControl) => {
    if (timeControl.includes('1+') || timeControl.includes('3+')) return 'destructive';
    if (timeControl.includes('5+') || timeControl.includes('10+')) return 'default';
    return 'secondary';
  };

  const StreamCard = ({ game, isFollowing = false }) => (
    <Card 
      className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
      onClick={() => onSelectStream(game)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar className="h-12 w-12 ring-2 ring-green-500">
                <AvatarImage src={game.streamer.avatar} alt={game.streamer.username} />
                <AvatarFallback>{game.streamer.username[0]}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-background" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-sm">{game.streamer.username}</h3>
                {game.streamer.isVerified && (
                  <Crown className="h-4 w-4 text-yellow-500" />
                )}
                {isFollowing && (
                  <Heart className="h-4 w-4 text-red-500 fill-current" />
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                vs {game.opponent.username} ({game.opponent.rating})
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="aspect-video bg-slate-900 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
            <div className="text-6xl text-slate-600">♔ ♕</div>
          </div>
          <div className="absolute top-3 left-3 flex space-x-2">
            <Badge variant={getTimeControlBadgeColor(game.timeControl)}>
              {game.timeControl}
            </Badge>
            <Badge variant="outline" className="bg-black/50 text-white border-white/20">
              <Play className="h-3 w-3 mr-1" />
              LIVE
            </Badge>
          </div>
          <div className="absolute bottom-3 right-3 flex items-center space-x-2 text-white text-sm">
            <Eye className="h-4 w-4" />
            <span>{game.viewers.toLocaleString()}</span>
          </div>
          <div className="absolute bottom-3 left-3 text-white text-xs bg-black/50 px-2 py-1 rounded">
            Move {game.moves.length}
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{formatTime(game.whiteTime)} - {formatTime(game.blackTime)}</span>
            </div>
            <Badge variant="outline">{game.gameType}</Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <MessageCircle className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Live Chess Streams</h1>
              <p className="text-muted-foreground">
                {liveGames.length} streamers are live now
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('all')}
              >
                All Streams
              </Button>
              <Button 
                variant={selectedCategory === 'following' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('following')}
              >
                <Heart className="h-4 w-4 mr-2" />
                Following
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Following Streams Section */}
        {selectedCategory === 'all' && followingStreams.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center">
                <Heart className="h-5 w-5 mr-2 text-red-500" />
                Streamers You Follow
              </h2>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {followingStreams.map(game => (
                <StreamCard key={game.id} game={game} isFollowing={true} />
              ))}
            </div>
          </div>
        )}

        {/* All Streams Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center">
              <Users className="h-5 w-5 mr-2" />
              {selectedCategory === 'following' ? 'Following' : 'All Live Streams'}
            </h2>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                <span>Live</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(selectedCategory === 'following' ? followingStreams : liveGames).map(game => (
              <StreamCard 
                key={game.id} 
                game={game} 
                isFollowing={selectedCategory === 'following' || followingStreams.some(f => f.id === game.id)}
              />
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Viewers</p>
                  <p className="text-2xl font-bold">
                    {liveGames.reduce((sum, game) => sum + game.viewers, 0).toLocaleString()}
                  </p>
                </div>
                <Eye className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Live Streamers</p>
                  <p className="text-2xl font-bold">{liveGames.length}</p>
                </div>
                <Users className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Games Today</p>
                  <p className="text-2xl font-bold">1,247</p>
                </div>
                <Trophy className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StreamDashboard;