import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  RotateCcw, 
  Flag, 
  Handshake, 
  MessageSquare,
  Volume2,
  VolumeX,
  Settings,
  Crown,
  Clock,
  Zap
} from 'lucide-react';

const ChessBoard = ({ gameData, showControls = true }) => {
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [highlightedSquares, setHighlightedSquares] = useState([]);

  // Chess piece Unicode symbols
  const pieces = {
    'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
    'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
  };

  // Convert FEN to board array
  const fenToBoard = (fen) => {
    const position = fen.split(' ')[0];
    const rows = position.split('/');
    const board = [];
    
    rows.forEach(row => {
      const boardRow = [];
      for (let char of row) {
        if (isNaN(char)) {
          boardRow.push(char);
        } else {
          for (let i = 0; i < parseInt(char); i++) {
            boardRow.push('');
          }
        }
      }
      board.push(boardRow);
    });
    
    return board;
  };

  const [board, setBoard] = useState(() => 
    gameData?.position ? fenToBoard(gameData.position) : 
    fenToBoard('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')
  );

  const getSquareColor = (row, col) => {
    const isLight = (row + col) % 2 === 0;
    if (selectedSquare && selectedSquare.row === row && selectedSquare.col === col) {
      return isLight ? 'bg-yellow-300' : 'bg-yellow-500';
    }
    if (highlightedSquares.some(sq => sq.row === row && sq.col === col)) {
      return isLight ? 'bg-green-200' : 'bg-green-400';
    }
    return isLight ? 'bg-amber-50' : 'bg-amber-900';
  };

  const handleSquareClick = (row, col) => {
    if (selectedSquare) {
      // Make move (mock)
      if (selectedSquare.row !== row || selectedSquare.col !== col) {
        const newBoard = [...board];
        const piece = newBoard[selectedSquare.row][selectedSquare.col];
        newBoard[selectedSquare.row][selectedSquare.col] = '';
        newBoard[row][col] = piece;
        setBoard(newBoard);
        
        // Add to highlighted squares for visual feedback
        setHighlightedSquares([
          { row: selectedSquare.row, col: selectedSquare.col },
          { row, col }
        ]);
        
        setTimeout(() => setHighlightedSquares([]), 2000);
      }
      setSelectedSquare(null);
    } else {
      if (board[row][col]) {
        setSelectedSquare({ row, col });
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSquareNotation = (row, col) => {
    const files = 'abcdefgh';
    const ranks = '87654321';
    return files[col] + ranks[row];
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Game Info Header */}
      <Card className="bg-slate-900 text-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Crown className="h-5 w-5 text-yellow-500" />
                <span className="font-semibold">
                  {gameData?.streamer?.username || 'ChessMaster'} ({gameData?.streamer?.rating || 2150})
                </span>
              </div>
              <Badge variant="outline" className="border-white/20 text-white">
                {gameData?.gameType || 'Blitz'}
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white">
                {gameData?.timeControl || '5+3'}
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="text-white hover:bg-white/10"
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Board Container */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Chess Board */}
        <Card className="flex-shrink-0">
          <CardContent className="p-6">
            <div className="relative">
              {/* Top Player Info */}
              <div className="flex items-center justify-between mb-4 p-3 bg-slate-100 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg">♚</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">
                      {gameData?.opponent?.username || 'Opponent'} ({gameData?.opponent?.rating || 2089})
                    </p>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span className={gameData?.currentTurn === 'black' ? 'text-red-500 font-bold' : ''}>
                        {formatTime(gameData?.blackTime || 301)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-slate-300 rounded-full" />
                  ))}
                </div>
              </div>

              {/* Chess Board */}
              <div className="relative bg-amber-100 p-4 rounded-lg shadow-lg">
                <div className="grid grid-cols-8 gap-0 border-2 border-amber-900 rounded">
                  {board.map((row, rowIndex) =>
                    row.map((piece, colIndex) => (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className={`
                          aspect-square flex items-center justify-center cursor-pointer
                          text-4xl font-bold select-none relative
                          hover:brightness-110 transition-all duration-200
                          ${getSquareColor(rowIndex, colIndex)}
                        `}
                        onClick={() => handleSquareClick(rowIndex, colIndex)}
                      >
                        {piece && pieces[piece]}
                        
                        {/* Square coordinates */}
                        {colIndex === 0 && (
                          <div className="absolute top-1 left-1 text-xs font-bold opacity-60">
                            {8 - rowIndex}
                          </div>
                        )}
                        {rowIndex === 7 && (
                          <div className="absolute bottom-1 right-1 text-xs font-bold opacity-60">
                            {String.fromCharCode(97 + colIndex)}
                          </div>
                        )}
                        
                        {/* Move indicator */}
                        {selectedSquare && selectedSquare.row === rowIndex && selectedSquare.col === colIndex && (
                          <div className="absolute inset-0 border-4 border-blue-500 rounded animate-pulse" />
                        )}
                      </div>
                    ))
                  )}
                </div>
                
                {/* Last move indicator */}
                {gameData?.moves && gameData.moves.length > 0 && (
                  <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    Last: {gameData.moves[gameData.moves.length - 1]}
                  </div>
                )}
              </div>

              {/* Bottom Player Info */}
              <div className="flex items-center justify-between mt-4 p-3 bg-slate-100 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white border-2 border-slate-300 rounded-full flex items-center justify-center">
                    <span className="text-slate-800 text-lg">♔</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">
                      {gameData?.streamer?.username || 'ChessMaster'} ({gameData?.streamer?.rating || 2150})
                    </p>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span className={gameData?.currentTurn === 'white' ? 'text-red-500 font-bold' : ''}>
                        {formatTime(gameData?.whiteTime || 298)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-slate-300 rounded-full" />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Game Controls & Info */}
        {showControls && (
          <div className="flex-1 space-y-4">
            {/* Game Controls */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Game Controls</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Resign
                  </Button>
                  <Button variant="outline" size="sm">
                    <Handshake className="h-4 w-4 mr-2" />
                    Draw
                  </Button>
                  <Button variant="outline" size="sm">
                    <Flag className="h-4 w-4 mr-2" />
                    Flag
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Move History */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Move History</h3>
                <div className="max-h-48 overflow-y-auto">
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    {gameData?.moves && gameData.moves.map((move, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        {index % 2 === 0 && (
                          <span className="text-muted-foreground text-xs">
                            {Math.floor(index / 2) + 1}.
                          </span>
                        )}
                        <span className="font-mono">{move}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analysis */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Zap className="h-4 w-4 mr-2" />
                  Live Analysis
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Position Evaluation:</span>
                    <span className="font-mono">+0.3</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Best Move:</span>
                    <span className="font-mono">Nf3</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                    <div className="bg-slate-600 h-2 rounded-full" style={{ width: '55%' }}></div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Black</span>
                    <span>White</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChessBoard;