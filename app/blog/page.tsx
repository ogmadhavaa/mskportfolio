import { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Blog | MSK - Cybersecurity GRC Insights",
  description:
    "Articles and insights on cybersecurity governance, risk management, compliance, cloud security, and threat hunting.",
};

const categories = [
  "ALL",
  "GRC",
  "CLOUD",
  "SECURITY",
  "COMPLIANCE",
  "THREAT HUNTING",
];

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 px-4">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            tag="blog"
            title="Security Log"
            subtitle="Thoughts on cybersecurity, GRC, cloud security, and the evolving threat landscape."
          />

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`font-mono text-xs px-3 py-1.5 rounded border transition-colors ${
                  cat === "ALL"
                    ? "border-terminal-green text-terminal-green bg-terminal-green/10"
                    : "border-terminal-border text-gray-500 hover:border-terminal-green/50 hover:text-terminal-green"
                }`}
              >
                [{cat}]
              </button>
            ))}
          </div>

          {/* Posts */}
          <div className="space-y-6">
            {posts.length === 0 ? (
              <div className="terminal-card text-center py-12">
                <p className="font-mono text-gray-500">
                  <span className="text-terminal-cyan">$</span> ls ./blog/
                  <br />
                  <span className="text-terminal-amber">
                    No posts yet. Check back soon.
                  </span>
                </p>
              </div>
            ) : (
              posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <article className="terminal-card group hover:glow-border cursor-pointer relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-terminal-green/10 text-terminal-green border border-terminal-green/20 w-fit">
                        {post.category}
                      </span>
                      <div className="font-mono text-xs text-gray-600 flex items-center gap-3">
                        <span>{post.date}</span>
                        <span>{post.readTime} read</span>
                      </div>
                    </div>

                    <h2 className="font-mono text-lg font-semibold text-white group-hover:text-terminal-green transition-colors mb-2">
                      {post.title}
                    </h2>

                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs text-gray-600"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-terminal-green group-hover:w-full transition-all duration-500" />
                  </article>
                </Link>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
