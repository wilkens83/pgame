import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Button } from "./components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import { Badge } from "./components/ui/badge";
import { Toaster } from "./components/ui/toaster";
import { 
  Crown, 
  LogIn, 
  Settings, 
  Bell, 
  Search,
  Menu,
  User,
  LogOut,
  Users,
  Trophy
} from "lucide-react";
import AuthModal from "./components/Auth/AuthModal";
import StreamDashboard from "./components/Dashboard/StreamDashboard";
import StreamViewer from "./components/Stream/StreamViewer";
import { mockCurrentUser } from "./data/mock";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedStream, setSelectedStream] = useState(null);
  const [notifications, setNotifications] = useState(2);

  // Auto-login for demo purposes (remove in production)
  useEffect(() => {
    const demoUser = localStorage.getItem('demoUser');
    if (demoUser) {
      setCurrentUser(JSON.parse(demoUser));
    }
  }, []);

  const handleAuthSuccess = (userData) => {
    const user = { ...mockCurrentUser, ...userData };
    setCurrentUser(user);
    localStorage.setItem('demoUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('demoUser');
    setSelectedStream(null);
  };

  const handleSelectStream = (stream) => {
    setSelectedStream(stream);
  };

  const handleBackToDashboard = () => {
    setSelectedStream(null);
  };

  // Navigation Header Component
  const NavigationHeader = () => (
    <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={handleBackToDashboard}>
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <Crown className="h-5 w-5 text-yellow-500" />
              </div>
              <span className="text-xl font-bold">ChessStream</span>
            </div>
            
            {currentUser && (
              <Badge variant="outline" className="hidden sm:flex">
                <Users className="h-3 w-3 mr-1" />
                Live Gaming Platform
              </Badge>
            )}
          </div>

          {/* Center Search (hidden on mobile when viewing stream) */}
          {!selectedStream && (
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search streamers, games..." 
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                {/* Notifications */}
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-4 w-4" />
                  {notifications > 0 && (
                    <div className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {notifications}
                    </div>
                  )}
                </Button>

                {/* User Profile */}
                <div className="flex items-center space-x-3">
                  <div className="hidden sm:block text-right">
                    <p className="text-sm font-medium">{currentUser.username}</p>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Trophy className="h-3 w-3" />
                      <span>{currentUser.rating}</span>
                      <span>•</span>
                      <span>{currentUser.followers} followers</span>
                    </div>
                  </div>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.username} />
                    <AvatarFallback>{currentUser.username[0]}</AvatarFallback>
                  </Avatar>
                </div>

                {/* Settings & Logout */}
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Button onClick={() => setShowAuthModal(true)}>
                <LogIn className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );

  // Landing Page Component
  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <NavigationHeader />
      <div className="relative overflow-hidden">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <Crown className="h-10 w-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Watch Chess
              <br />
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Like Never Before
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join the world's most interactive chess streaming platform. Watch masters play, 
              learn from the best, and engage with a passionate community of chess enthusiasts.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button 
                size="lg" 
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-xl text-lg"
                onClick={() => setShowAuthModal(true)}
              >
                Start Watching Free
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Live Streaming</h3>
              <p className="text-slate-300">Watch top players compete in real-time with interactive chat and community engagement.</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Trophy className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Learn & Improve</h3>
              <p className="text-slate-300">Get live analysis, move suggestions, and learn from grandmaster commentary.</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Crown className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Elite Community</h3>
              <p className="text-slate-300">Connect with verified players and chess enthusiasts from around the world.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="App">
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50">
          {!currentUser ? (
            <LandingPage />
          ) : selectedStream ? (
            <StreamViewer 
              gameData={selectedStream} 
              onBack={handleBackToDashboard}
            />
          ) : (
            <>
              <NavigationHeader />
              <StreamDashboard 
                currentUser={currentUser}
                onSelectStream={handleSelectStream}
              />
            </>
          )}

          {/* Auth Modal */}
          <AuthModal
            isOpen={showAuthModal}
            onClose={() => setShowAuthModal(false)}
            onAuthSuccess={handleAuthSuccess}
          />

          {/* Toast Container */}
          <Toaster />
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
