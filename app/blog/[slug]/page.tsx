import { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found | MSK" };
  return {
    title: `${post.title} | MSK Blog`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-24 px-4 flex items-center justify-center">
          <div className="terminal-card text-center max-w-md">
            <p className="font-mono text-terminal-red text-lg mb-4">
              404: Post not found
            </p>
            <p className="font-mono text-gray-500 text-sm mb-6">
              $ cat ./blog/{params.slug}.mdx
              <br />
              <span className="text-terminal-red">
                error: No such file or directory
              </span>
            </p>
            <Link
              href="/blog"
              className="font-mono text-sm text-terminal-green hover:underline"
            >
              $ cd ../blog
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 px-4">
        <article className="max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            href="/blog"
            className="font-mono text-sm text-gray-500 hover:text-terminal-green transition-colors inline-flex items-center gap-2 mb-8"
          >
            <span>&lt;-</span> back to blog
          </Link>

          {/* Header */}
          <header className="mb-12">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-terminal-green/10 text-terminal-green border border-terminal-green/20">
              {post.category}
            </span>
            <h1 className="font-mono text-2xl sm:text-3xl font-bold text-white mt-4 mb-4">
              {post.title}
            </h1>
            <div className="font-mono text-sm text-gray-500 flex items-center gap-4">
              <span>{post.date}</span>
              <span className="text-terminal-border">|</span>
              <span>{post.readTime} read</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.map((tag) => (
                <span key={tag} className="font-mono text-xs text-gray-600">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="mt-6 w-full h-px bg-terminal-border" />
          </header>

          {/* Content */}
          <div className="prose prose-invert prose-green max-w-none
                          prose-headings:font-mono prose-headings:text-terminal-green
                          prose-p:text-gray-300 prose-p:leading-relaxed
                          prose-a:text-terminal-cyan prose-a:no-underline hover:prose-a:underline
                          prose-code:text-terminal-green prose-code:bg-terminal-bg-card prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                          prose-pre:bg-terminal-bg-card prose-pre:border prose-pre:border-terminal-border
                          prose-li:text-gray-300
                          prose-strong:text-white
                          prose-blockquote:border-terminal-green/50 prose-blockquote:text-gray-400">
            {/* Render MDX content as formatted text */}
            {post.content.split("\n").map((line, i) => {
              if (line.startsWith("## ")) {
                return (
                  <h2 key={i} className="font-mono text-terminal-green text-xl font-bold mt-8 mb-4">
                    {line.replace("## ", "")}
                  </h2>
                );
              }
              if (line.startsWith("### ")) {
                return (
                  <h3 key={i} className="font-mono text-terminal-cyan text-lg font-semibold mt-6 mb-3">
                    {line.replace("### ", "")}
                  </h3>
                );
              }
              if (line.startsWith("- ")) {
                return (
                  <li key={i} className="text-gray-300 ml-4 mb-1 list-disc">
                    {line.replace("- ", "")}
                  </li>
                );
              }
              if (line.startsWith("**") && line.endsWith("**")) {
                return (
                  <p key={i} className="text-white font-semibold mt-4 mb-2">
                    {line.replace(/\*\*/g, "")}
                  </p>
                );
              }
              if (line.trim() === "") {
                return <br key={i} />;
              }
              return (
                <p key={i} className="text-gray-300 leading-relaxed mb-2">
                  {line}
                </p>
              );
            })}
          </div>

          {/* Footer nav */}
          <div className="mt-16 pt-8 border-t border-terminal-border">
            <Link
              href="/blog"
              className="font-mono text-sm text-terminal-green hover:underline"
            >
              &lt;- $ cd ../blog
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
