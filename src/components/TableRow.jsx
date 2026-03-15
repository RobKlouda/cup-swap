import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { motion, AnimatePresence } from 'framer-motion';
import Cup from './Cup';

// Grey silhouette cup for the hidden target row
function GhostCup() {
  return (
    <svg
      width="64"
      height="84"
      viewBox="0 0 48 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[32px] h-[42px] xs:w-[44px] xs:h-[58px] sm:w-[72px] sm:h-[96px] opacity-20"
      style={{ transform: 'scaleY(-1)' }}
    >
      <path
        d="M8 4 L40 4 L36 56 L12 56 Z"
        fill="#9CA3AF"
        stroke="#6B7280"
        strokeWidth="2"
      />
      <ellipse cx="24" cy="4" rx="17" ry="4" fill="#6B7280" />
      <ellipse cx="24" cy="56" rx="13" ry="3" fill="#6B7280" opacity="0.6" />
    </svg>
  );
}

function TableSlot({ index, cup }) {
  const { isOver, setNodeRef } = useDroppable({
    id: `table-slot-${index}`,
    data: { type: 'table', index },
  });

  const baseClass = 'cup-slot';
  const stateClass = isOver
    ? 'cup-slot-over'
    : cup
    ? 'cup-slot-filled'
    : '';

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-sm font-bold text-white/70">{index + 1}</span>
      <div
        ref={setNodeRef}
        className={`${baseClass} ${stateClass}`}
        aria-label={`Table slot ${index + 1}${cup ? `, contains ${cup.color} cup` : ', empty'}`}
        role="region"
      >
        <AnimatePresence mode="popLayout">
          {cup && (
            <motion.div
              key={cup.id}
              initial={{ scale: 0.6, opacity: 0, y: -10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.6, opacity: 0, y: 10 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18, duration: 0.4 }}
            >
              <Cup id={cup.id} color={cup.color} source={{ type: 'table', index }} flipped />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function TableRow({ slots }) {
  return (
    <div className="relative">
      {/* Player's guess row */}
      <div className="flex flex-nowrap justify-center gap-1.5 sm:gap-4 px-1 relative z-10">
        {slots.map((cup, index) => (
          <TableSlot key={index} index={index} cup={cup} />
        ))}
      </div>

      {/* Table surface */}
      <div className="mx-auto mt-2 rounded-xl bg-gradient-to-b from-amber-800 to-amber-900 border-2 border-amber-700/60 shadow-lg"
        style={{ width: '100%', maxWidth: '100%', height: '12px' }}
      />

      {/* Hidden target row — grey ghost cups with "?" label */}
      <div className="mt-3 flex flex-col items-center">
        <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">
          Hidden Sequence
        </p>
        <div className="flex flex-nowrap justify-center gap-1.5 sm:gap-4 px-1">
          {slots.map((_, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <div className="w-[40px] h-[56px] xs:w-[52px] xs:h-[72px] sm:w-[84px] sm:h-[116px] flex items-center justify-center
                rounded-xl border-2 border-dashed border-white/15 bg-white/5">
                <GhostCup />
              </div>
              <span className="text-lg font-bold text-white/20">?</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
