import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import Cup from './Cup';

export default function CupTray({ cups }) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'tray',
    data: { type: 'tray' },
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-nowrap justify-center gap-1.5 sm:gap-4 px-2 sm:px-4 py-3 sm:py-4 rounded-2xl min-h-[88px] sm:min-h-[120px]
        bg-white/15 backdrop-blur-sm border-2 border-dashed transition-all duration-200
        ${isOver ? 'border-yellow-300 bg-yellow-300/20' : 'border-white/30'}`}
      aria-label="Cup tray - drag cups from here to the table"
      role="region"
    >
      {cups.length === 0 && (
        <p className="text-white/50 text-sm italic py-4 self-center">All cups placed on table</p>
      )}
      {cups.map((cup) => (
        <div key={cup.id} className="tray-slot">
          <Cup id={cup.id} color={cup.color} source={{ type: 'tray' }} />
        </div>
      ))}
    </div>
  );
}
