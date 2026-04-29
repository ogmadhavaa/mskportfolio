import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-terminal-border bg-terminal-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-mono text-terminal-green text-lg font-bold glow-text mb-3">
              MSK_
            </h3>
            <p className="text-gray-500 text-sm font-mono">
              Sr. Information Security Analyst
              <br />
              Cybersecurity GRC Professional
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-mono text-terminal-cyan text-sm mb-3">
              // navigation
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/blog", label: "Blog" },
                { href: "/jobs-intel", label: "Jobs Intel" },
                { href: "/resume", label: "Resume" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-sm text-gray-500 hover:text-terminal-green transition-colors"
                >
                  $ cd {link.label.toLowerCase()}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono text-terminal-cyan text-sm mb-3">
              // connect
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href="https://github.com/ogmadhavaa"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-gray-500 hover:text-terminal-green transition-colors"
              >
                github.com/ogmadhavaa
              </a>
              <a
                href="https://www.linkedin.com/in/kolluri-madhava-sai-4587a711a/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-gray-500 hover:text-terminal-green transition-colors"
              >
                linkedin.com/in/kolluri-madhava-sai
              </a>
              <a
                href="mailto:ogmadhavaa@gmail.com"
                className="font-mono text-sm text-gray-500 hover:text-terminal-green transition-colors"
              >
                ogmadhavaa@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-terminal-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-gray-600">
            <span className="text-terminal-green">&gt;</span> {new Date().getFullYear()} Madhava Sai Kolluri. All rights reserved.
          </p>
          <p className="font-mono text-xs text-gray-600">
            Built with Next.js + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
