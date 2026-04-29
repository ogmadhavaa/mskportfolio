"use client";

import { useState, useEffect } from "react";

const bootLines = [
  { text: "BIOS POST... OK", delay: 200 },
  { text: "Loading kernel modules...", delay: 400 },
  { text: "Initializing security protocols...", delay: 300 },
  { text: "Mounting /dev/portfolio...", delay: 250 },
  { text: "Starting GRC engine v2.0...", delay: 350 },
  { text: "Loading NIST 800-53 controls... [200+ loaded]", delay: 300 },
  { text: "Verifying credentials... [AUTHENTICATED]", delay: 400 },
  { text: "System ready.", delay: 200 },
  { text: "", delay: 500 },
];

export default function BootSequence({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const showNext = () => {
      if (i < bootLines.length) {
        const line = bootLines[i];
        setVisibleLines((prev) => [...prev, line.text]);
        i++;
        setTimeout(showNext, line.delay);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 500);
        }, 300);
      }
    };
    showNext();
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-terminal-bg flex items-center justify-center transition-opacity duration-500 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="max-w-xl w-full px-6">
        <div className="mb-4 font-mono text-terminal-green text-xs">
          MSK Security Terminal v2.0
        </div>
        <div className="font-mono text-sm space-y-1">
          {visibleLines.map((line, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-terminal-cyan shrink-0">&gt;</span>
              <span
                className={
                  line.includes("OK") || line.includes("AUTHENTICATED") || line.includes("ready")
                    ? "text-terminal-green"
                    : "text-gray-400"
                }
              >
                {line}
              </span>
            </div>
          ))}
          {!done && (
            <div className="flex items-center gap-2">
              <span className="text-terminal-cyan">&gt;</span>
              <span className="animate-blink text-terminal-green">_</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
