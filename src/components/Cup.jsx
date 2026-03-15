import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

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

// Reusable SVG cup shape — used by Cup and ghost/silhouette cups
export function CupSvg({ color, flipped, className = '' }) {
  const fill = COLOR_HEX[color] || color;
  const dark = DARKEN[color] || fill;

  return (
    <svg
      width="64"
      height="84"
      viewBox="0 0 48 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-lg w-[32px] h-[42px] xs:w-[44px] xs:h-[58px] sm:w-[72px] sm:h-[96px] ${className}`}
      style={flipped ? { transform: 'scaleY(-1)' } : undefined}
    >
      {/* Cup body (trapezoid) */}
      <path
        d="M8 4 L40 4 L36 56 L12 56 Z"
        fill={fill}
        stroke={dark}
        strokeWidth="2"
        rx="4"
      />
      {/* Rim */}
      <ellipse cx="24" cy="4" rx="17" ry="4" fill={dark} />
      {/* Highlight */}
      <path
        d="M14 10 L16 48"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Bottom rim */}
      <ellipse cx="24" cy="56" rx="13" ry="3" fill={dark} opacity="0.6" />
    </svg>
  );
}

export default function Cup({ id, color, source, flipped = false }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data: { color, source },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 100 : 1,
    opacity: isDragging ? 0.4 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'none',
    transition: isDragging ? 'none' : 'opacity 0.15s ease',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      aria-label={`${color} cup`}
      role="button"
      className={`flex items-center justify-center select-none ${isDragging ? 'scale-110' : ''}`}
    >
      <CupSvg color={color} flipped={flipped} />
    </div>
  );
}
