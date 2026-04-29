"use client";

import { useEffect, useRef, useState } from "react";

interface StatsCardProps {
  value: string;
  label: string;
  suffix?: string;
}

export default function StatsCard({ value, label, suffix = "" }: StatsCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const increment = numericValue / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, numericValue]);

  return (
    <div ref={ref} className="terminal-card text-center group hover:glow-border">
      <div className="font-mono text-3xl sm:text-4xl font-bold text-terminal-green glow-text">
        {count}
        {suffix}
      </div>
      <div className="font-mono text-sm text-gray-500 mt-2">{label}</div>
    </div>
  );
}
