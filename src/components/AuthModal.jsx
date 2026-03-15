import React, { useState } from 'react';
import { submitScore } from '../lib/supabase';

export default function AuthModal({ isOpen, onClose, timeRemaining, checksUsed, difficulty, onScoreSaved }) {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('idle'); // idle | saving | saved | error
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  async function handleSave() {
    const trimmed = name.trim();
    if (!trimmed) return;

    setStatus('saving');
    setErrorMsg('');
    try {
      await submitScore(trimmed, timeRemaining, checksUsed, difficulty);
      setStatus('saved');
      if (onScoreSaved) onScoreSaved();
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong');
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center shadow-2xl">
        {status === 'saved' ? (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Score Saved!</h2>
            <p className="text-gray-600 mb-6">Your score has been added to the leaderboard.</p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white
                font-bold rounded-full hover:scale-105 transition-transform
                focus:outline-none focus:ring-4 focus:ring-emerald-300/50"
            >
              Nice!
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Save Your Score</h2>
            <p className="text-gray-600 mb-4">
              Enter a display name for the leaderboard.
            </p>
            <input
              type="text"
              maxLength={20}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl text-gray-800
                focus:border-purple-500 focus:outline-none mb-1 text-center"
              disabled={status === 'saving'}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
            <p className="text-xs text-gray-400 mb-4">{name.trim().length}/20 characters</p>
            {status === 'error' && (
              <p className="text-red-500 text-sm mb-4">{errorMsg}</p>
            )}
            <div className="flex gap-3 justify-center">
              <button
                onClick={onClose}
                className="px-5 py-2 bg-gray-200 text-gray-700 font-bold rounded-full
                  hover:bg-gray-300 transition-colors focus:outline-none"
                disabled={status === 'saving'}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!name.trim() || status === 'saving'}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white
                  font-bold rounded-full hover:scale-105 transition-transform
                  focus:outline-none focus:ring-4 focus:ring-purple-300/50
                  disabled:opacity-50 disabled:hover:scale-100"
              >
                {status === 'saving' ? 'Saving...' : 'Save'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
