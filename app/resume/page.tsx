import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import TerminalWindow from "@/components/TerminalWindow";
import { experiences, skills, certifications } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume | MSK - Madhava Sai Kolluri",
  description:
    "Download and view the professional resume of Madhava Sai Kolluri, Sr. Information Security Analyst.",
};

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            tag="resume"
            title="Resume"
            subtitle="Professional experience and qualifications at a glance."
          />

          {/* Download Section */}
          <div className="terminal-card mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-mono text-terminal-green text-lg font-semibold">
                Download Resume
              </h3>
              <p className="font-mono text-sm text-gray-500 mt-1">
                PDF format -- last updated April 2026
              </p>
            </div>
            <a
              href="/resume.pdf"
              download
              className="font-mono text-sm px-6 py-3 rounded border border-terminal-green text-terminal-green
                         hover:bg-terminal-green hover:text-terminal-bg transition-all duration-300 whitespace-nowrap"
            >
              $ download --resume.pdf
            </a>
          </div>

          {/* Inline Resume Preview */}
          <TerminalWindow title="resume_preview.txt" className="mb-8">
            <div className="font-mono text-sm space-y-6">
              {/* Header */}
              <div className="text-center border-b border-terminal-border pb-4">
                <h2 className="text-xl text-terminal-green font-bold glow-text">
                  MADHAVA SAI KOLLURI
                </h2>
                <p className="text-gray-400 mt-1">
                  Sr. Information Security Analyst
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Bloomington, IL | (309) 612-6327 | ogmadhavaa@gmail.com
                </p>
                <div className="flex justify-center gap-4 mt-2 text-xs">
                  <a
                    href="https://github.com/ogmadhavaa"
                    className="text-terminal-cyan hover:underline"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kolluri-madhava-sai-4587a711a/"
                    className="text-terminal-cyan hover:underline"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="text-terminal-cyan text-xs uppercase tracking-wider mb-2">
                  // Professional Summary
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Results-driven cybersecurity professional with 9+ years of
                  experience in governance, risk management, and compliance
                  (GRC). Expertise in NIST 800-53, RMF, FedRAMP, and HIPAA
                  frameworks. Proven track record in Assessment &
                  Authorization (A&A), achieving 95% ATO acceptance rates.
                  Skilled in cloud security (Azure, AWS, GCP), IAM
                  governance, and security program development for healthcare
                  and enterprise environments.
                </p>
              </div>

              {/* Experience */}
              <div>
                <h3 className="text-terminal-cyan text-xs uppercase tracking-wider mb-3">
                  // Experience
                </h3>
                {experiences.map((exp, i) => (
                  <div key={i} className="mb-4 last:mb-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <div>
                        <span className="text-white font-semibold text-xs">
                          {exp.title}
                        </span>
                        <span className="text-gray-500 text-xs">
                          {" "}
                          @ {exp.company}
                        </span>
                      </div>
                      <span className="text-gray-600 text-xs shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-gray-600 text-xs">{exp.location}</p>
                    <ul className="mt-1 space-y-0.5">
                      {exp.highlights.map((h, j) => (
                        <li
                          key={j}
                          className="text-gray-400 text-xs flex items-start gap-1"
                        >
                          <span className="text-terminal-green shrink-0">
                            -
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-terminal-cyan text-xs uppercase tracking-wider mb-2">
                  // Technical Skills
                </h3>
                {skills.map((skill, i) => (
                  <div key={i} className="mb-2 last:mb-0">
                    <span className="text-white text-xs font-semibold">
                      {skill.category}:
                    </span>{" "}
                    <span className="text-gray-400 text-xs">
                      {skill.items.join(", ")}
                    </span>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-terminal-cyan text-xs uppercase tracking-wider mb-2">
                  // Certifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {certifications.map((cert, i) => (
                    <div key={i} className="text-xs flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          cert.status === "active"
                            ? "bg-terminal-green"
                            : "bg-terminal-amber"
                        }`}
                      />
                      <span className="text-gray-300">{cert.name}</span>
                      <span className="text-gray-600">({cert.issuer})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-terminal-cyan text-xs uppercase tracking-wider mb-2">
                  // Education
                </h3>
                <div className="text-xs">
                  <span className="text-white font-semibold">
                    Master of Science in Cybersecurity
                  </span>
                  <br />
                  <span className="text-gray-500">
                    Illinois State University, Bloomington, IL
                  </span>
                </div>
              </div>
            </div>
          </TerminalWindow>

          <div className="text-center">
            <Link
              href="/"
              className="font-mono text-sm text-gray-500 hover:text-terminal-green transition-colors"
            >
              &lt;- $ cd ~/home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
