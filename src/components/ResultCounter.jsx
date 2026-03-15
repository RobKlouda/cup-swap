import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ResultCounter({ correctCount, totalCups, shaking }) {
  return (
    <div className="flex justify-center my-2">
      <AnimatePresence mode="wait">
        {correctCount === null ? (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl sm:text-3xl font-bold px-8 py-3 rounded-2xl bg-white/10 text-white/40"
            aria-live="polite"
          >
            ?/{totalCups} Correct
          </motion.div>
        ) : (
          <motion.div
            key={correctCount}
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`text-2xl sm:text-4xl font-bold px-8 py-3 rounded-2xl shadow-lg
              ${correctCount === totalCups
                ? 'bg-emerald-400/40 text-emerald-200 ring-2 ring-emerald-300'
                : 'bg-white/20 text-white'}
              ${shaking ? 'animate-shake' : ''}`}
            aria-live="polite"
            aria-label={`${correctCount} out of ${totalCups} correct`}
          >
            {correctCount}/{totalCups} Correct
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
