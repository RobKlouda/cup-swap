import React from 'react';
import { motion } from 'framer-motion';

export default function CheckButton({ onClick, visible }) {
  if (!visible) return null;

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="px-8 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 text-white
        font-bold text-lg rounded-full shadow-lg hover:shadow-xl
        transition-shadow duration-200 focus:outline-none focus:ring-4
        focus:ring-emerald-300/50"
      aria-label="Check your guess"
    >
      Check!
    </motion.button>
  );
}
