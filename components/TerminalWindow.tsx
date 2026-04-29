interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function TerminalWindow({
  title = "terminal",
  children,
  className = "",
}: TerminalWindowProps) {
  return (
    <div
      className={`bg-terminal-bg-card border border-terminal-border rounded-lg overflow-hidden ${className}`}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2 bg-terminal-bg border-b border-terminal-border">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-terminal-red" />
          <div className="w-3 h-3 rounded-full bg-terminal-amber" />
          <div className="w-3 h-3 rounded-full bg-terminal-green" />
        </div>
        <span className="font-mono text-xs text-gray-500 ml-2">
          {title}
        </span>
      </div>
      {/* Content */}
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
