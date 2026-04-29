"use client";

import { Experience } from "@/lib/data";

export default function TimelineItem({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  return (
    <div className="relative pl-8 sm:pl-12 pb-12 last:pb-0 group">
      {/* Timeline line */}
      <div className="absolute left-0 sm:left-4 top-0 bottom-0 w-px bg-terminal-border group-last:bg-gradient-to-b group-last:from-terminal-border group-last:to-transparent" />

      {/* Timeline dot */}
      <div className="absolute left-[-4px] sm:left-[12px] top-1 w-[9px] h-[9px] rounded-full bg-terminal-green border-2 border-terminal-bg glow-border" />

      {/* Card */}
      <div className="terminal-card hover:glow-border transition-all duration-300">
        {/* Period */}
        <div className="font-mono text-xs text-terminal-cyan mb-2">
          {experience.period}
        </div>

        {/* Title */}
        <h3 className="font-mono text-terminal-green text-lg font-semibold">
          {experience.title}
        </h3>

        {/* Company */}
        <p className="font-mono text-gray-400 text-sm mt-1">
          <span className="text-terminal-amber">@</span> {experience.company}{" "}
          <span className="text-gray-600">// {experience.location}</span>
        </p>

        {/* Highlights */}
        <ul className="mt-4 space-y-2">
          {experience.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
              <span className="text-terminal-green shrink-0 mt-0.5 font-mono">
                &gt;
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
