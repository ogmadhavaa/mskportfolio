import { Skill } from "@/lib/data";

const iconMap: Record<string, string> = {
  shield: "\u{1F6E1}",
  cloud: "☁",
  lock: "\u{1F512}",
  "file-check": "\u{1F4CB}",
  monitor: "\u{1F4CA}",
  "bar-chart": "\u{1F4C8}",
};

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="terminal-card group hover:glow-border">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">{iconMap[skill.icon] || "\u{1F527}"}</span>
        <h3 className="font-mono text-terminal-green text-sm font-semibold">
          {skill.category}
        </h3>
      </div>

      {/* Items */}
      <div className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="font-mono text-xs px-2 py-1 rounded border border-terminal-border text-gray-400
                       group-hover:border-terminal-green/30 group-hover:text-terminal-green/80 transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
