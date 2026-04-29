"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TypeWriter from "@/components/TypeWriter";
import MatrixRain from "@/components/MatrixRain";
import BootSequence from "@/components/BootSequence";
import TerminalWindow from "@/components/TerminalWindow";
import TimelineItem from "@/components/TimelineItem";
import SkillCard from "@/components/SkillCard";
import ProjectCard from "@/components/ProjectCard";
import StatsCard from "@/components/StatsCard";
import CertBadge from "@/components/CertBadge";
import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";
import {
  experiences,
  skills,
  projects,
  certifications,
} from "@/lib/data";

const ASCII_LOGO = `
 __  __  ____   _  __
|  \\/  |/ ___| | |/ /
| |\\/| |\\___ \\ | ' /
| |  | | ___) || . \\
|_|  |_||____/ |_|\\_\\
`;

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}

      <div
        className={`transition-opacity duration-1000 ${
          booted ? "opacity-100" : "opacity-0"
        }`}
      >
        <MatrixRain />
        <Navbar />

        {/* ===== HERO ===== */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center px-4 pt-20"
        >
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            {/* ASCII Logo */}
            <pre className="font-mono text-terminal-green text-xs sm:text-sm md:text-base glow-text whitespace-pre leading-tight mb-6 inline-block">
              {ASCII_LOGO}
            </pre>

            {/* Typed title */}
            <h1 className="font-mono text-xl sm:text-2xl md:text-3xl text-white mb-4">
              <TypeWriter
                texts={[
                  "Sr. Information Security Analyst",
                  "Cybersecurity GRC Professional",
                  "NIST 800-53 | FedRAMP | HIPAA",
                  "Cloud Security Engineer",
                ]}
                speed={60}
                pauseTime={2500}
              />
            </h1>

            <p className="text-gray-500 font-mono text-sm max-w-xl mx-auto mb-8">
              Securing enterprises through governance, risk management, and
              compliance. Building resilient security programs in healthcare
              and cloud environments.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#experience"
                className="font-mono text-sm px-6 py-3 rounded border border-terminal-green text-terminal-green
                           hover:bg-terminal-green hover:text-terminal-bg transition-all duration-300"
              >
                $ explore --portfolio
              </a>
              <a
                href="#contact"
                className="font-mono text-sm px-6 py-3 rounded border border-terminal-border text-gray-400
                           hover:border-terminal-cyan hover:text-terminal-cyan transition-all duration-300"
              >
                $ init --contact
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 max-w-2xl mx-auto">
              <StatsCard value="9" suffix="+" label="Years Experience" />
              <StatsCard value="200" suffix="+" label="Controls Mapped" />
              <StatsCard value="3" suffix="" label="ATO Approvals" />
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="font-mono text-xs text-gray-600">
              scroll down
              <br />
              <span className="text-terminal-green text-lg">v</span>
            </div>
          </div>
        </section>

        {/* ===== EXPERIENCE ===== */}
        <section id="experience" className="relative z-10 py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              tag="experience"
              title="Career Timeline"
              subtitle="From data operations to enterprise cybersecurity governance."
            />
            <div className="mt-8">
              {experiences.map((exp, i) => (
                <TimelineItem key={i} experience={exp} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section id="about" className="relative z-10 py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeader tag="about" title="About Me" />
            <TerminalWindow title="msk@portfolio:~/about">
              <div className="font-mono text-sm space-y-4">
                <div>
                  <span className="text-terminal-cyan">$ </span>
                  <span className="text-terminal-green">cat</span>{" "}
                  <span className="text-gray-400">about.txt</span>
                </div>
                <p className="text-gray-300 leading-relaxed pl-4 border-l-2 border-terminal-green/30">
                  9+ years of experience, started in data operations and grew
                  into full-scale cybersecurity governance, risk management,
                  and compliance across healthcare and cloud environments.
                </p>
                <p className="text-gray-400 leading-relaxed pl-4 border-l-2 border-terminal-border">
                  I specialize in Assessment &amp; Authorization (A&amp;A),
                  NIST 800-53 control implementation, and building security
                  programs that align technical controls with business
                  objectives. My approach combines deep technical knowledge of
                  cloud platforms (Azure, AWS, GCP) with strategic GRC
                  frameworks to deliver measurable security outcomes.
                </p>
                <p className="text-gray-400 leading-relaxed pl-4 border-l-2 border-terminal-border">
                  Currently exploring the intersection of AI and GRC --
                  building tools that automate compliance workflows and bring
                  intelligence to risk management.
                </p>
                <div className="mt-4">
                  <span className="text-terminal-cyan">$ </span>
                  <span className="text-gray-400">
                    Location: <span className="text-white">Bloomington, IL</span>
                  </span>
                </div>
                <div>
                  <span className="text-terminal-cyan">$ </span>
                  <span className="text-gray-400">
                    Status: <span className="text-terminal-green">Open to opportunities</span>
                  </span>
                </div>
              </div>
            </TerminalWindow>
          </div>
        </section>

        {/* ===== SKILLS ===== */}
        <section id="skills" className="relative z-10 py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              tag="skills"
              title="Technical Arsenal"
              subtitle="Frameworks, tools, and platforms in my security toolkit."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((skill, i) => (
                <SkillCard key={i} skill={skill} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section id="projects" className="relative z-10 py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              tag="projects"
              title="Mission Log"
              subtitle="Key projects and security initiatives."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project, i) => (
                <ProjectCard key={i} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== CERTIFICATIONS ===== */}
        <section id="certifications" className="relative z-10 py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              tag="certifications"
              title="Credentials"
              subtitle="Professional certifications and qualifications."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, i) => (
                <CertBadge key={i} cert={cert} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section id="contact" className="relative z-10 py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              tag="contact"
              title="Establish Connection"
              subtitle="Let's discuss how I can help secure your organization."
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Contact Info */}
              <TerminalWindow title="msk@portfolio:~/contact">
                <div className="font-mono text-sm space-y-4">
                  <div>
                    <span className="text-terminal-cyan">email:</span>{" "}
                    <a
                      href="mailto:ogmadhavaa@gmail.com"
                      className="text-terminal-green hover:underline"
                    >
                      ogmadhavaa@gmail.com
                    </a>
                  </div>
                  <div>
                    <span className="text-terminal-cyan">phone:</span>{" "}
                    <a
                      href="tel:+13096126327"
                      className="text-gray-300 hover:text-terminal-green"
                    >
                      (309) 612-6327
                    </a>
                  </div>
                  <div>
                    <span className="text-terminal-cyan">location:</span>{" "}
                    <span className="text-gray-300">Bloomington, IL</span>
                  </div>
                  <div className="border-t border-terminal-border pt-4">
                    <span className="text-terminal-cyan">// links</span>
                  </div>
                  <div>
                    <a
                      href="https://github.com/ogmadhavaa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-terminal-green transition-colors flex items-center gap-2"
                    >
                      <span className="text-terminal-green">&gt;</span>
                      github.com/ogmadhavaa
                    </a>
                  </div>
                  <div>
                    <a
                      href="https://www.linkedin.com/in/kolluri-madhava-sai-4587a711a/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-terminal-green transition-colors flex items-center gap-2"
                    >
                      <span className="text-terminal-green">&gt;</span>
                      linkedin.com/in/kolluri-madhava-sai
                    </a>
                  </div>
                </div>
              </TerminalWindow>

              {/* Form */}
              <TerminalWindow title="msk@portfolio:~/message">
                <ContactForm />
              </TerminalWindow>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
