"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

interface PetalConfig {
  id: number;
  leftPercent: number;
  size: number;
  scale: number;
  opacity: number;
  duration: number;
  delay: number;
  swayX: number;
  rotateEnd: number;
  variant: 0 | 1 | 2;
}

/**
 * 20 crimson rose petals distributed along the outer left/right framing edges
 * (0-18% and 82-95%) so center wedding typography remains unobstructed.
 */
const PETALS: PetalConfig[] = [
  { id: 1, leftPercent: 3, size: 15, scale: 0.9, opacity: 0.86, duration: 11.5, delay: 0.2, swayX: 24, rotateEnd: 420, variant: 0 },
  { id: 2, leftPercent: 11, size: 12, scale: 0.78, opacity: 0.72, duration: 14.2, delay: 2.1, swayX: -18, rotateEnd: -380, variant: 1 },
  { id: 3, leftPercent: 6, size: 20, scale: 1.05, opacity: 0.92, duration: 9.8, delay: 4.5, swayX: 32, rotateEnd: 510, variant: 2 },
  { id: 4, leftPercent: 15, size: 11, scale: 0.72, opacity: 0.65, duration: 16.4, delay: 1.1, swayX: -26, rotateEnd: 340, variant: 0 },
  { id: 5, leftPercent: 2, size: 18, scale: 0.96, opacity: 0.88, duration: 12.6, delay: 6.2, swayX: 20, rotateEnd: -460, variant: 1 },
  { id: 6, leftPercent: 14, size: 14, scale: 0.84, opacity: 0.78, duration: 13.8, delay: 3.4, swayX: 28, rotateEnd: 400, variant: 2 },
  { id: 7, leftPercent: 8, size: 22, scale: 1.08, opacity: 0.94, duration: 10.4, delay: 7.5, swayX: -16, rotateEnd: -490, variant: 0 },
  { id: 8, leftPercent: 17, size: 13, scale: 0.76, opacity: 0.62, duration: 17.8, delay: 5.0, swayX: 14, rotateEnd: 360, variant: 1 },
  { id: 9, leftPercent: 4, size: 16, scale: 0.92, opacity: 0.84, duration: 15.1, delay: 8.8, swayX: 35, rotateEnd: 440, variant: 2 },
  { id: 10, leftPercent: 12, size: 11, scale: 0.71, opacity: 0.58, duration: 18.6, delay: 0.8, swayX: -22, rotateEnd: -320, variant: 0 },

  { id: 11, leftPercent: 84, size: 16, scale: 0.94, opacity: 0.88, duration: 11.2, delay: 0.6, swayX: -26, rotateEnd: -430, variant: 1 },
  { id: 12, leftPercent: 91, size: 12, scale: 0.75, opacity: 0.68, duration: 15.5, delay: 2.9, swayX: 18, rotateEnd: 390, variant: 2 },
  { id: 13, leftPercent: 87, size: 21, scale: 1.06, opacity: 0.95, duration: 9.4, delay: 5.2, swayX: -32, rotateEnd: -520, variant: 0 },
  { id: 14, leftPercent: 94, size: 14, scale: 0.82, opacity: 0.76, duration: 13.4, delay: 1.7, swayX: -14, rotateEnd: 350, variant: 1 },
  { id: 15, leftPercent: 83, size: 19, scale: 1.0, opacity: 0.9, duration: 12.1, delay: 6.9, swayX: -28, rotateEnd: -450, variant: 2 },
  { id: 16, leftPercent: 89, size: 11, scale: 0.74, opacity: 0.64, duration: 16.9, delay: 4.1, swayX: 22, rotateEnd: 370, variant: 0 },
  { id: 17, leftPercent: 93, size: 17, scale: 0.95, opacity: 0.85, duration: 10.9, delay: 8.1, swayX: -24, rotateEnd: -480, variant: 1 },
  { id: 18, leftPercent: 85, size: 13, scale: 0.8, opacity: 0.7, duration: 14.7, delay: 3.6, swayX: 16, rotateEnd: 410, variant: 2 },
  { id: 19, leftPercent: 90, size: 22, scale: 1.1, opacity: 0.92, duration: 11.8, delay: 9.4, swayX: -36, rotateEnd: -460, variant: 0 },
  { id: 20, leftPercent: 82, size: 12, scale: 0.72, opacity: 0.6, duration: 19.2, delay: 1.3, swayX: -12, rotateEnd: 330, variant: 1 },
];

function PetalShape({ variant }: { variant: 0 | 1 | 2 }) {
  const id = useId();
  const gradId = `petal-${variant}-${id}`;

  const paths = [
    "M12,2 C18,3 22,9 20,16 C18,21 12,23 7,20 C2,17 2,9 6,4 C8,2 10,2 12,2 Z",
    "M10,1 C17,2 21,8 19,15 C16,20 10,22 5,19 C1,16 3,8 7,3 C8,2 9,1 10,1 Z",
    "M13,2 C19,5 21,12 18,18 C15,22 8,22 5,17 C2,12 4,5 9,2 C11,1 12,2 13,2 Z",
  ];

  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#D63B4D" />
          <stop offset="55%" stopColor="#9A1626" />
          <stop offset="100%" stopColor="#5C0913" />
        </radialGradient>
      </defs>
      <path d={paths[variant]} fill={`url(#${gradId})`} />
      <path
        d="M8,6 C11,4 14,5 16,8"
        fill="none"
        stroke="rgba(255, 210, 215, 0.28)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RosePetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: "-8vh",
            x: 0,
            rotate: 0,
            opacity: petal.opacity,
            scale: petal.scale,
          }}
          animate={{
            y: "108vh",
            x: [0, petal.swayX, -petal.swayX * 0.6, petal.swayX * 0.4],
            rotate: petal.rotateEnd,
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0"
          style={{
            left: `${petal.leftPercent}%`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            filter: "drop-shadow(0px 2px 4px rgba(115, 25, 36, 0.18))",
          }}
        >
          <PetalShape variant={petal.variant} />
        </motion.div>
      ))}
    </div>
  );
}
