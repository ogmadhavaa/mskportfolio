"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("sent");

    setTimeout(() => {
      setStatus("idle");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-mono text-xs text-terminal-cyan mb-1">
            name:
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 font-mono text-sm text-gray-300
                       focus:border-terminal-green focus:outline-none focus:ring-1 focus:ring-terminal-green/50 transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-terminal-cyan mb-1">
            email:
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 font-mono text-sm text-gray-300
                       focus:border-terminal-green focus:outline-none focus:ring-1 focus:ring-terminal-green/50 transition-colors"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-terminal-cyan mb-1">
          subject:
        </label>
        <input
          type="text"
          required
          value={formData.subject}
          onChange={(e) =>
            setFormData({ ...formData, subject: e.target.value })
          }
          className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 font-mono text-sm text-gray-300
                     focus:border-terminal-green focus:outline-none focus:ring-1 focus:ring-terminal-green/50 transition-colors"
          placeholder="GRC Consultation"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-terminal-cyan mb-1">
          message:
        </label>
        <textarea
          required
          rows={5}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 font-mono text-sm text-gray-300
                     focus:border-terminal-green focus:outline-none focus:ring-1 focus:ring-terminal-green/50 transition-colors resize-none"
          placeholder="Tell me about your project..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="w-full sm:w-auto font-mono text-sm px-6 py-3 rounded border border-terminal-green text-terminal-green
                   hover:bg-terminal-green hover:text-terminal-bg transition-all duration-300
                   disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "idle" && "$ send_message"}
        {status === "sending" && "$ sending..."}
        {status === "sent" && "$ message_sent [OK]"}
        {status === "error" && "$ error -- retry"}
      </button>
    </form>
  );
}
