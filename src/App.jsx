import React, { useEffect, useCallback, useState } from 'react';
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import TableRow from './components/TableRow';
import CupTray from './components/CupTray';
import Timer from './components/Timer';
import CheckButton from './components/CheckButton';
import ResultCounter from './components/ResultCounter';
import WinScreen from './components/WinScreen';
import LoseScreen from './components/LoseScreen';
import useGameLogic from './hooks/useGameLogic';
import useTimer from './hooks/useTimer';

const MODES = {
  easy: { cups: 5, label: 'Easy', timer: 60 },
  hard: { cups: 8, label: 'Hard', timer: 60 },
};

export default function App() {
  const [difficulty, setDifficulty] = useState('easy');
  const cupCount = MODES[difficulty].cups;

  const {
    target,
    tableSlots,
    trayCups,
    checksUsed,
    correctCount,
    gameState,
    isTableFull,
    shaking,
    startGame,
    placeCupOnTable,
    moveCupBetweenSlots,
    removeCupFromTable,
    checkGuess,
    triggerLose,
  } = useGameLogic(cupCount);

  const { secondsLeft, start: startTimer, reset: resetTimer } = useTimer(MODES[difficulty].timer);

  useEffect(() => {
    startGame(cupCount);
    resetTimer();
    setTimeout(() => startTimer(), 50);
  }, [difficulty]);

  // Lose when timer hits 0
  useEffect(() => {
    if (secondsLeft === 0 && gameState === 'playing') {
      triggerLose();
    }
  }, [secondsLeft, gameState, triggerLose]);

  const handlePlayAgain = useCallback(() => {
    startGame(cupCount);
    resetTimer();
    setTimeout(() => startTimer(), 50);
  }, [startGame, resetTimer, startTimer, cupCount]);

  const handleSwitchDifficulty = useCallback((mode) => {
    if (mode !== difficulty) {
      setDifficulty(mode);
    }
  }, [difficulty]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 100, tolerance: 5 },
    }),
    useSensor(KeyboardSensor)
  );

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over || !active) return;
    if (gameState !== 'playing') return;

    const activeData = active.data.current;
    const overData = over.data.current;

    const fromTray = activeData.source?.type === 'tray';
    const fromTable = activeData.source?.type === 'table';
    const fromSlotIndex = activeData.source?.index;

    const toTray = over.id === 'tray';
    const toTable = overData?.type === 'table';
    const toSlotIndex = overData?.index;

    if (fromTray && toTable && toSlotIndex !== undefined) {
      placeCupOnTable(active.id, toSlotIndex);
    } else if (fromTable && toTable && toSlotIndex !== undefined && fromSlotIndex !== undefined) {
      if (fromSlotIndex !== toSlotIndex) {
        moveCupBetweenSlots(fromSlotIndex, toSlotIndex);
      }
    } else if (fromTable && toTray && fromSlotIndex !== undefined) {
      removeCupFromTable(fromSlotIndex);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-4 sm:px-8 py-4 bg-white/10 backdrop-blur-sm">
        {/* Difficulty Toggle — left */}
        <div className="flex rounded-xl overflow-hidden border border-white/30">
          {Object.entries(MODES).map(([key, mode]) => (
            <button
              key={key}
              onClick={() => handleSwitchDifficulty(key)}
              className={`px-3 py-1.5 text-sm font-bold transition-all duration-200
                ${difficulty === key
                  ? 'bg-white text-purple-700'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Timer — center */}
        <Timer secondsLeft={secondsLeft} />

        {/* Reset — right */}
        <button
          onClick={handlePlayAgain}
          className="px-4 py-2 bg-white/20 text-white font-bold rounded-xl
            hover:bg-white/30 transition-colors focus:outline-none focus:ring-2
            focus:ring-white/50 text-sm sm:text-base"
          aria-label="Reset game"
        >
          Reset
        </button>
      </header>

      {/* Title */}
      <div className="text-center py-3 sm:py-5">
        <h1 className="text-3xl sm:text-4xl text-white drop-shadow-lg">
          Cup Swap
        </h1>
        <p className="text-white/60 text-sm mt-1">
          Match the hidden sequence! Drag cups to the slots, then check.
        </p>
      </div>

      {/* Game Area */}
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <main className="flex-1 flex flex-col items-center justify-center gap-4 sm:gap-6 px-2 pb-4">
          {/* Table Row with surface + hidden sequence underneath */}
          <section aria-label="Table - drop cups here">
            <TableRow slots={tableSlots} />
          </section>

          {/* Result Counter — prominent in the middle */}
          <ResultCounter correctCount={correctCount} totalCups={cupCount} shaking={shaking} />

          {/* Check Button */}
          <CheckButton onClick={checkGuess} visible={isTableFull && gameState === 'playing'} />

          {/* Cup Tray — pick your cups from here */}
          <section className="w-full max-w-2xl" aria-label="Your cup tray">
            <p className="text-center text-white/50 text-xs font-bold uppercase tracking-widest mb-2">
              Your Cups
            </p>
            <CupTray cups={trayCups} />
          </section>
        </main>
      </DndContext>

      {/* Win/Lose Overlays */}
      {gameState === 'won' && (
        <WinScreen
          timeRemaining={secondsLeft}
          checksUsed={checksUsed}
          totalCups={cupCount}
          difficulty={difficulty}
          onPlayAgain={handlePlayAgain}
        />
      )}
      {gameState === 'lost' && (
        <LoseScreen targetSequence={target} difficulty={difficulty} onPlayAgain={handlePlayAgain} />
      )}
    </div>
  );
}
