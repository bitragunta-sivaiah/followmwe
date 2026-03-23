"use client";
import { motion } from "framer-motion";

interface LogoProps {
  size?: number;
  showText?: boolean;
  animate?: boolean;
  className?: string;
}

export default function Logo({
  size = 40,
  showText = true,
  animate = true,
  className = "",
}: LogoProps) {
  const iconSize = size;
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Icon */}
      <motion.svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={animate ? { rotate: [0, 5, -5, 0] } : {}}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Outer glow ring */}
        <circle
          cx="24" cy="24" r="22"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeDasharray="6 3"
          opacity="0.4"
        />
        {/* Main circle */}
        <circle cx="24" cy="24" r="16" fill="var(--accent)" opacity="0.12" />

        {/* Orbit path */}
        <ellipse
          cx="24" cy="24" rx="14" ry="7"
          stroke="var(--accent)"
          strokeWidth="1.5"
          opacity="0.5"
          fill="none"
          transform="rotate(-20 24 24)"
        />

        {/* Center dot — the "me" */}
        <circle cx="24" cy="24" r="5" fill="var(--accent)" />

        {/* Trailing dot — "follow" */}
        <motion.circle
          cx="35" cy="20" r="3"
          fill="var(--brand-300)"
          animate={animate ? {
            cx: [35, 25, 13, 18, 35],
            cy: [20, 30, 24, 16, 20],
          } : {}}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Second trailing dot */}
        <motion.circle
          cx="13" cy="24" r="2"
          fill="var(--brand-400)"
          opacity="0.6"
          animate={animate ? {
            cx: [13, 20, 35, 28, 13],
            cy: [24, 14, 20, 32, 24],
          } : {}}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Arrow indicator */}
        <motion.path
          d="M 30 18 L 36 14 L 32 20"
          stroke="var(--accent)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={animate ? { opacity: [1, 0.4, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className="font-display gradient-text"
            style={{ fontSize: size * 0.55, letterSpacing: "-0.02em" }}
          >
            Follow Me
          </span>
          <span
            className="font-body"
            style={{ fontSize: size * 0.28, color: "var(--text-muted)", letterSpacing: "0.08em" }}
          >
            YOUR DAY, ELEVATED
          </span>
        </div>
      )}
    </div>
  );
}
