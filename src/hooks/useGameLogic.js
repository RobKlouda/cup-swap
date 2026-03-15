import { useState, useCallback, useMemo } from 'react';

// 10 distinct colors — every cup is a unique color
const ALL_COLORS = [
  'red', 'blue', 'green', 'orange', 'pink',
  'yellow', 'purple', 'teal', 'coral', 'lime',
];

const COLOR_MAP = {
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

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateTargetSequence(cupCount) {
  // Pick cupCount distinct colors so every cup is a different color
  const shuffled = shuffleArray(ALL_COLORS);
  return shuffled.slice(0, cupCount);
}

export default function useGameLogic(cupCount = 5) {
  const [target, setTarget] = useState(() => generateTargetSequence(cupCount));
  const [tableSlots, setTableSlots] = useState(() => Array(cupCount).fill(null));
  const [trayCups, setTrayCups] = useState(() => {
    const initial = generateTargetSequence(cupCount);
    setTarget(initial);
    const cups = initial.map((color, i) => ({ id: `cup-${i}`, color }));
    return shuffleArray(cups);
  });
  const [checksUsed, setChecksUsed] = useState(0);
  const [correctCount, setCorrectCount] = useState(null);
  const [gameState, setGameState] = useState('idle'); // idle, playing, won, lost
  const [shaking, setShaking] = useState(false);

  const isTableFull = useMemo(() => tableSlots.every((s) => s !== null), [tableSlots]);

  const startGame = useCallback((count) => {
    const n = count || cupCount;
    const newTarget = generateTargetSequence(n);
    const cups = newTarget.map((color, i) => ({ id: `cup-${i}`, color }));
    setTarget(newTarget);
    setTrayCups(shuffleArray(cups));
    setTableSlots(Array(n).fill(null));
    setChecksUsed(0);
    setCorrectCount(null);
    setGameState('playing');
    setShaking(false);
  }, [cupCount]);

  const placeCupOnTable = useCallback((cupId, slotIndex) => {
    setTrayCups((prev) => {
      const cup = prev.find((c) => c.id === cupId);
      if (!cup) return prev;

      setTableSlots((slots) => {
        const newSlots = [...slots];
        if (newSlots[slotIndex] !== null) {
          const displaced = newSlots[slotIndex];
          setTrayCups((t) => [...t.filter((c) => c.id !== cupId), displaced]);
        }
        newSlots[slotIndex] = cup;
        return newSlots;
      });

      return prev.filter((c) => c.id !== cupId);
    });
  }, []);

  const moveCupBetweenSlots = useCallback((fromSlot, toSlot) => {
    setTableSlots((prev) => {
      const newSlots = [...prev];
      const temp = newSlots[toSlot];
      newSlots[toSlot] = newSlots[fromSlot];
      newSlots[fromSlot] = temp;
      return newSlots;
    });
  }, []);

  const removeCupFromTable = useCallback((slotIndex) => {
    setTableSlots((prev) => {
      const cup = prev[slotIndex];
      if (!cup) return prev;
      const newSlots = [...prev];
      newSlots[slotIndex] = null;
      setTrayCups((tray) => [...tray, cup]);
      return newSlots;
    });
  }, []);

  const checkGuess = useCallback(() => {
    if (!isTableFull) return;

    let correct = 0;
    for (let i = 0; i < tableSlots.length; i++) {
      if (tableSlots[i] && tableSlots[i].color === target[i]) {
        correct++;
      }
    }

    setChecksUsed((prev) => prev + 1);
    setCorrectCount(correct);

    if (correct === tableSlots.length) {
      setGameState('won');
    } else {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
  }, [isTableFull, tableSlots, target]);

  const triggerLose = useCallback(() => {
    setGameState('lost');
  }, []);

  return {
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
    COLOR_MAP,
  };
}
