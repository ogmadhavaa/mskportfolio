import { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="terminal-card group hover:glow-border relative overflow-hidden">
      {/* Status indicator */}
      <div className="absolute top-4 right-4">
        <span
          className={`font-mono text-xs px-2 py-1 rounded ${
            project.status === "completed"
              ? "bg-terminal-green/10 text-terminal-green border border-terminal-green/30"
              : "bg-terminal-amber/10 text-terminal-amber border border-terminal-amber/30"
          }`}
        >
          {project.status === "completed" ? "DEPLOYED" : "IN DEV"}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-mono text-terminal-green text-base font-semibold pr-20 mb-2">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {project.description}
      </p>

      {/* Metric */}
      <div className="font-mono text-sm mb-4">
        <span className="text-terminal-cyan">result:</span>{" "}
        <span className="text-terminal-green">{project.metric}</span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-2 py-0.5 rounded bg-terminal-bg text-gray-500 border border-terminal-border"
          >
            #{tag.toLowerCase().replace(/\s+/g, "-")}
          </span>
        ))}
      </div>

      {/* Hover effect line */}
      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-terminal-green group-hover:w-full transition-all duration-500" />
    </div>
  );
}
