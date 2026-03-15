import React from 'react';

export default function Timer({ secondsLeft }) {
  const isLow = secondsLeft <= 10;
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div
      className={`text-3xl sm:text-4xl font-bold tabular-nums tracking-wider
        ${isLow ? 'animate-pulse-red text-red-400' : 'text-white'}`}
      aria-label={`Time remaining: ${secondsLeft} seconds`}
      role="timer"
    >
      {display}
    </div>
  );
}
