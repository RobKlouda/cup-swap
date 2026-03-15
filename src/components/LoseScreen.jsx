import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchLeaderboard } from '../lib/supabase';

const COLOR_HEX = {
  red: '#EF4444',
  blue: '#3B82F6',
  green: '#22C55E',
  orange: '#F97316',
  pink: '#EC4899',
  yellow: '#EAB308',
  purple: '#8B5CF6',
  teal: '#14B8A6',
  coral: '#F97066',
  lime: '#84CC16',
};

const DARKEN = {
  red: '#DC2626',
  blue: '#2563EB',
  green: '#16A34A',
  orange: '#EA580C',
  pink: '#DB2777',
  yellow: '#CA8A04',
  purple: '#7C3AED',
  teal: '#0D9488',
  coral: '#E7524A',
  lime: '#65A30D',
};

function MiniCup({ color, delay }) {
  const fill = COLOR_HEX[color] || color;
  const dark = DARKEN[color] || fill;

  return (
    <motion.div
      initial={{ rotateY: 90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
    >
      <svg width="36" height="48" viewBox="0 0 48 64" fill="none">
        <path d="M8 4 L40 4 L36 56 L12 56 Z" fill={fill} stroke={dark} strokeWidth="2" />
        <ellipse cx="24" cy="4" rx="17" ry="4" fill={dark} />
        <path d="M14 10 L16 48" stroke="rgba(255,255,255,0.35)" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="24" cy="56" rx="13" ry="3" fill={dark} opacity="0.6" />
      </svg>
    </motion.div>
  );
}

export default function LoseScreen({ targetSequence, difficulty, onPlayAgain }) {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loadingBoard, setLoadingBoard] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const scores = await fetchLeaderboard(difficulty);
        setLeaderboard(scores);
      } catch {
        // silently fail
      } finally {
        setLoadingBoard(false);
      }
    }
    load();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl p-8 sm:p-12
        text-center text-white max-w-lg mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-4xl sm:text-5xl mb-4">Time's Up!</h2>
        <p className="text-lg mb-6 text-white/80">Here was the target sequence:</p>
        <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mb-6 px-2">
          {targetSequence.map((color, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-xs font-bold text-white/60 mb-1">{i + 1}</span>
              <MiniCup color={color} delay={i * 0.1} />
            </div>
          ))}
        </div>

        {/* Leaderboard */}
        <div className="bg-white/20 rounded-2xl p-4 mb-6 text-left">
          <h3 className="text-center font-bold text-lg mb-3">
            Top 10 — {difficulty === 'hard' ? 'Hard' : 'Easy'}
          </h3>
          {loadingBoard ? (
            <p className="text-center text-white/70 text-sm">Loading...</p>
          ) : leaderboard.length === 0 ? (
            <p className="text-center text-white/70 text-sm">No scores yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-white/70">
                  <th className="text-left pb-1">#</th>
                  <th className="text-left pb-1">Name</th>
                  <th className="text-right pb-1">Checks</th>
                  <th className="text-right pb-1">Time</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((row, i) => (
                  <tr key={i} className="border-t border-white/10">
                    <td className="py-1">{i + 1}</td>
                    <td className="py-1">{row.player_name}</td>
                    <td className="py-1 text-right">{row.checks_used}</td>
                    <td className="py-1 text-right">{row.time_remaining}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <button
          onClick={onPlayAgain}
          className="px-8 py-3 bg-white text-red-500 font-bold text-lg rounded-full
            shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200
            focus:outline-none focus:ring-4 focus:ring-white/50"
        >
          Try Again
        </button>
      </div>
    </motion.div>
  );
}
