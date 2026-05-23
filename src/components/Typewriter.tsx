"use client";

import { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number; // ms per character
  delay?: number; // ms before starting
  className?: string;
};

export default function Typewriter({ text, speed = 60, delay = 400, className = "" }: Props) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setStarted(false);
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [text, delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) return;

    const timer = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [started, displayed, text, speed]);

  return (
    <span className={className}>
      {displayed}
      {/* Blinking cursor — hides once typing is done */}
      {displayed.length < text.length && (
        <span className="inline-block w-0.5 h-5 bg-current ml-0.5 align-middle animate-pulse" />
      )}
    </span>
  );
}
