import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import party from 'party-js';
import { fetchLeaderboard } from '../lib/supabase';
import AuthModal from './AuthModal';

export default function WinScreen({ timeRemaining, checksUsed, totalCups, difficulty, onPlayAgain }) {
  const containerRef = useRef(null);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loadingBoard, setLoadingBoard] = useState(true);

  useEffect(() => {
    if (containerRef.current) {
      party.confetti(containerRef.current, {
        count: party.variation.range(80, 120),
        spread: party.variation.range(20, 40),
      });
    }
    loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    try {
      const scores = await fetchLeaderboard(difficulty);
      setLeaderboard(scores);
    } catch {
      // silently fail - leaderboard is optional
    } finally {
      setLoadingBoard(false);
    }
  }

  return (
    <>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      >
        <div className="bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-3xl p-8 sm:p-12
          text-center text-white max-w-md mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
          <h2 className="text-4xl sm:text-5xl mb-4">You Win!</h2>
          <div className="space-y-3 text-lg mb-6">
            <p className="text-white/70 text-sm uppercase tracking-wide">
              {difficulty === 'hard' ? 'Hard Mode (8 cups)' : 'Easy Mode (5 cups)'}
            </p>
            <p>
              Checks used: <span className="font-bold text-2xl">{checksUsed}</span>
            </p>
            <p>
              Time remaining: <span className="font-bold text-2xl">{timeRemaining}s</span>
            </p>
          </div>

          {/* Leaderboard */}
          <div className="bg-white/20 rounded-2xl p-4 mb-6 text-left">
            <h3 className="text-center font-bold text-lg mb-3">
              Top 10 — {difficulty === 'hard' ? 'Hard' : 'Easy'}
            </h3>
            {loadingBoard ? (
              <p className="text-center text-white/70 text-sm">Loading...</p>
            ) : leaderboard.length === 0 ? (
              <p className="text-center text-white/70 text-sm">No scores yet. Be the first!</p>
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

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setShowSaveModal(true)}
              className="px-6 py-3 bg-yellow-400 text-yellow-900 font-bold text-lg rounded-full
                shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200
                focus:outline-none focus:ring-4 focus:ring-yellow-300/50"
            >
              Save Score
            </button>
            <button
              onClick={onPlayAgain}
              className="px-8 py-3 bg-white text-emerald-600 font-bold text-lg rounded-full
                shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200
                focus:outline-none focus:ring-4 focus:ring-white/50"
            >
              Play Again
            </button>
          </div>
        </div>
      </motion.div>

      <AuthModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        timeRemaining={timeRemaining}
        checksUsed={checksUsed}
        difficulty={difficulty}
        onScoreSaved={loadLeaderboard}
      />
    </>
  );
}
