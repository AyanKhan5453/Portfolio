import React, { useState, useEffect, useRef } from 'react';
import { X, RotateCcw, Play, Gamepad2 } from 'lucide-react';

export default function SimonModal({ isOpen, onClose }) {
  const btns = ['red', 'yellow', 'green', 'blue'];

  const [gameSeq, setGameSeq] = useState([]);
  const [userSeq, setUserSeq] = useState([]);
  const [started, setStarted] = useState(false);
  const [level, setLevel] = useState(0);
  const [statusText, setStatusText] = useState('Press any key or Start to play');
  const [activeFlash, setActiveFlash] = useState(null); // { color, type: 'game' | 'user' }
  const [isGameOver, setIsGameOver] = useState(false);

  const timeoutRef = useRef(null);

  const triggerFlash = (color, type) => {
    setActiveFlash({ color, type });
    setTimeout(() => {
      setActiveFlash(null);
    }, 250);
  };

  const levelUp = (currentSeq) => {
    setUserSeq([]);
    const nextLevel = currentSeq.length + 1;
    setLevel(nextLevel);
    setStatusText(`Level ${nextLevel}`);

    const randIdx = Math.floor(Math.random() * 4);
    const randColor = btns[randIdx];
    const updatedSeq = [...currentSeq, randColor];
    setGameSeq(updatedSeq);

    setTimeout(() => {
      triggerFlash(randColor, 'game');
    }, 300);
  };

  const startGame = () => {
    setIsGameOver(false);
    setStarted(true);
    setGameSeq([]);
    setUserSeq([]);
    levelUp([]);
  };

  // Listen for keypress to start/restart when modal is open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!started) {
        startGame();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, started]);

  // Reset when closed
  useEffect(() => {
    if (!isOpen) {
      setStarted(false);
      setGameSeq([]);
      setUserSeq([]);
      setLevel(0);
      setIsGameOver(false);
      setStatusText('Press any key or Start to play');
    }
  }, [isOpen]);

  const handleBtnPress = (color) => {
    if (!started) return;

    triggerFlash(color, 'user');
    const updatedUserSeq = [...userSeq, color];
    setUserSeq(updatedUserSeq);

    const idx = updatedUserSeq.length - 1;

    if (updatedUserSeq[idx] === gameSeq[idx]) {
      if (updatedUserSeq.length === gameSeq.length) {
        timeoutRef.current = setTimeout(() => {
          levelUp(gameSeq);
        }, 800);
      }
    } else {
      setIsGameOver(true);
      setStatusText(`Game Over! Score: ${level}`);
      setStarted(false);
      setGameSeq([]);
      setUserSeq([]);
      setTimeout(() => setIsGameOver(false), 300);
    }
  };

  if (!isOpen) return null;

  const buttonStyles = {
    red: {
      base: 'bg-[#d95980] hover:brightness-110',
      label: '1',
    },
    yellow: {
      base: 'bg-[#f99b45] hover:brightness-110',
      label: '2',
    },
    green: {
      base: 'bg-[#63aac0] hover:brightness-110',
      label: '3',
    },
    blue: {
      base: 'bg-[#819ff9] hover:brightness-110',
      label: '4',
    },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className={`border border-slate-border rounded-xl w-full max-w-md overflow-hidden shadow-2xl transition-colors duration-150 ${
          isGameOver ? 'bg-rose-950/90' : 'bg-slate-midnight'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-border bg-obsidian">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-amber-spark" />
            <span className="font-mono text-xs font-semibold text-alabaster">
              Simon Says — First JS Build
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-midnight border border-slate-border text-slate-steel hover:text-alabaster"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Game Board */}
        <div className="p-6 text-center">
          <h3 className="font-display text-2xl font-bold text-alabaster mb-1">
            Simon Says Game
          </h3>
          <p className="font-mono text-xs text-cyan-electric mb-6 h-5">
            {statusText}
          </p>

          {/* 2x2 Color Grid */}
          <div className="grid grid-cols-2 gap-4 max-w-[260px] mx-auto mb-6">
            {btns.map((color) => {
              const isGameFlashing =
                activeFlash?.color === color && activeFlash?.type === 'game';
              const isUserFlashing =
                activeFlash?.color === color && activeFlash?.type === 'user';

              let bgClass = buttonStyles[color].base;
              if (isGameFlashing) bgClass = 'bg-white scale-95';
              if (isUserFlashing) bgClass = 'bg-emerald-400 scale-95';

              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleBtnPress(color)}
                  className={`h-28 w-28 rounded-2xl border-4 border-obsidian font-display font-bold text-lg text-obsidian/80 shadow-lg transition-all duration-150 active:scale-95 ${bgClass}`}
                >
                  {buttonStyles[color].label}
                </button>
              );
            })}
          </div>

          {/* Start / Restart Button */}
          {!started && (
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 bg-amber-spark text-obsidian font-display font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-amber-spark/90 transition-colors"
            >
              {level > 0 ? (
                <>
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Start Game</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}