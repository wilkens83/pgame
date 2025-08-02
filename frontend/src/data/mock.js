// Mock data for the chess streaming platform

export const mockUsers = [
  {
    id: '1',
    username: 'ChessMaster2024',
    email: 'chessmaster@example.com',
    phone: '+1234567890',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    followers: 1250,
    following: 340,
    isVerified: true,
    rating: 2150,
    gamesPlayed: 847,
    wins: 523,
    losses: 201,
    draws: 123,
    bio: 'International Master | Chess content creator | Streaming daily at 8PM EST',
    joinDate: '2023-03-15',
    isLive: true,
    currentViewers: 234
  },
  {
    id: '2', 
    username: 'QueenGambit',
    email: 'queen@example.com',
    phone: '+1234567891',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    followers: 890,
    following: 120,
    isVerified: true,
    rating: 1980,
    gamesPlayed: 623,
    wins: 401,
    losses: 145,
    draws: 77,
    bio: 'Tactical genius | Teaching chess fundamentals',
    joinDate: '2023-06-20',
    isLive: true,
    currentViewers: 156
  },
  {
    id: '3',
    username: 'RookieRising',
    email: 'rookie@example.com', 
    phone: '+1234567892',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    followers: 156,
    following: 89,
    isVerified: false,
    rating: 1456,
    gamesPlayed: 234,
    wins: 145,
    losses: 67,
    draws: 22,
    bio: 'Learning and growing every day',
    joinDate: '2024-01-10',
    isLive: false,
    currentViewers: 0
  }
];

export const mockCurrentUser = {
  id: '4',
  username: 'YourUsername',
  email: 'you@example.com',
  phone: '+1234567893',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
  followers: 89,
  following: 156,
  isVerified: false,
  rating: 1234,
  gamesPlayed: 45,
  wins: 23,
  losses: 15,
  draws: 7,
  bio: 'Aspiring chess streamer',
  joinDate: '2024-07-01',
  isLive: false,
  currentViewers: 0
};

export const mockLiveGames = [
  {
    id: '1',
    streamer: mockUsers[0],
    opponent: {
      username: 'KnightRider88',
      rating: 2089,
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150&h=150&fit=crop&crop=face'
    },
    viewers: 234,
    gameType: 'Blitz',
    timeControl: '5+3',
    position: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    whiteTime: 298,
    blackTime: 301,
    currentTurn: 'white',
    moves: ['e4', 'e5', 'Nf3', 'Nc6'],
    status: 'ongoing',
    startTime: Date.now() - 600000
  },
  {
    id: '2', 
    streamer: mockUsers[1],
    opponent: {
      username: 'BishopBlitz',
      rating: 1876,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face'
    },
    viewers: 156,
    gameType: 'Rapid',
    timeControl: '10+0',
    position: 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 2 3',
    whiteTime: 578,
    blackTime: 592,
    currentTurn: 'white',
    moves: ['e4', 'e5', 'Nf3', 'Nf6'],
    status: 'ongoing',
    startTime: Date.now() - 300000
  }
];

export const mockChatMessages = [
  {
    id: '1',
    username: 'ChessFan123',
    message: 'Great opening choice!',
    timestamp: Date.now() - 30000,
    isFollower: true,
    isModerator: false
  },
  {
    id: '2',
    username: 'TacticalTiger',
    message: 'I would have played Nc3 instead',
    timestamp: Date.now() - 25000,
    isFollower: false,
    isModerator: false
  },
  {
    id: '3',
    username: 'ModeratorMike',
    message: 'Keep chat respectful everyone!',
    timestamp: Date.now() - 20000,
    isFollower: true,
    isModerator: true
  },
  {
    id: '4',
    username: 'BeginnerBob',
    message: 'Can someone explain why that was a good move?',
    timestamp: Date.now() - 15000,
    isFollower: false,
    isModerator: false
  },
  {
    id: '5',
    username: 'QueenSacrifice',
    message: 'This position looks winning for white!',
    timestamp: Date.now() - 10000,
    isFollower: true,
    isModerator: false
  }
];

export const mockFollowingStreams = mockLiveGames.filter(game => 
  [mockUsers[0].id, mockUsers[1].id].includes(game.streamer.id)
);

export const mockNotifications = [
  {
    id: '1',
    type: 'follow',
    message: 'ChessNewbie started following you',
    timestamp: Date.now() - 3600000,
    read: false
  },
  {
    id: '2',
    type: 'live',
    message: 'ChessMaster2024 is now live!',
    timestamp: Date.now() - 1800000,
    read: false
  },
  {
    id: '3',
    type: 'game_result',
    message: 'You won your last game against PawnPusher',
    timestamp: Date.now() - 7200000,
    read: true
  }
];