"use client";

import { useState, useEffect, useCallback } from "react";

interface TextScrambleProps {
  text: string;
  isActive: boolean;
  className?: string;
  speed?: number;
}

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

export function TextScramble({
  text,
  isActive,
  className = "",
  speed = 30,
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);

  const scramble = useCallback(() => {
    let iteration = 0;
    const maxIterations = text.length;

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) {
              return text[index];
            }
            if (char === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration += 1 / 3;

      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    if (isActive) {
      const cleanup = scramble();
      return cleanup;
    } else {
      setDisplayText(text);
    }
  }, [isActive, scramble, text]);

  return <span className={className}>{displayText}</span>;
}

