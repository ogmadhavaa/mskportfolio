import { Certification } from "@/lib/data";

export default function CertBadge({ cert }: { cert: Certification }) {
  return (
    <div className="terminal-card flex items-center gap-4 hover:glow-border group">
      {/* Status indicator */}
      <div
        className={`w-3 h-3 rounded-full shrink-0 ${
          cert.status === "active"
            ? "bg-terminal-green shadow-[0_0_8px_rgba(0,255,65,0.5)]"
            : "bg-terminal-amber shadow-[0_0_8px_rgba(255,176,0,0.5)] animate-pulse"
        }`}
      />

      <div className="min-w-0">
        <h4 className="font-mono text-sm font-semibold text-white truncate">
          {cert.name}
        </h4>
        <p className="font-mono text-xs text-gray-500">
          {cert.issuer}
          {cert.status === "in-progress" && (
            <span className="text-terminal-amber ml-2">[IN PROGRESS]</span>
          )}
        </p>
      </div>
    </div>
  );
}
