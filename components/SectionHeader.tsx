interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ tag, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <div className="font-mono text-terminal-cyan text-sm mb-2">
        // {tag}
      </div>
      <h2 className="font-mono text-2xl sm:text-3xl font-bold text-white">
        {title}
        <span className="text-terminal-green animate-blink">_</span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-500 max-w-2xl">{subtitle}</p>
      )}
      <div className="mt-4 w-20 h-0.5 bg-terminal-green" />
    </div>
  );
}
