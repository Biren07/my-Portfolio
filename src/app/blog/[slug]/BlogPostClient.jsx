"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  Share2,
  Copy,
  Check,
  Twitter,
  Linkedin,
  ArrowRight,
  Code2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { usePortfolioProfile } from "@/hooks/use-portfolio";
import "@/app/portfolio.css";

// Simple helper to render article markdown blocks cleanly
function RenderContent({ content }) {
  if (!content) return null;

  // Split into paragraphs / code blocks
  const parts = [];
  const lines = content.split("\n");
  let currentBlock = [];
  let inCode = false;
  let codeLang = "";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      if (inCode) {
        // Close code block
        parts.push({
          type: "code",
          lang: codeLang,
          value: currentBlock.join("\n"),
        });
        currentBlock = [];
        inCode = false;
        codeLang = "";
      } else {
        // Start code block
        if (currentBlock.length > 0) {
          parts.push({ type: "text", value: currentBlock.join("\n") });
          currentBlock = [];
        }
        inCode = true;
        codeLang = line.trim().replace(/^```/, "");
      }
      continue;
    }

    currentBlock.push(line);
  }

  if (currentBlock.length > 0) {
    if (inCode) {
      parts.push({ type: "code", lang: codeLang, value: currentBlock.join("\n") });
    } else {
      parts.push({ type: "text", value: currentBlock.join("\n") });
    }
  }

  return (
    <div className="space-y-6 text-foreground/90 text-sm sm:text-base leading-relaxed">
      {parts.map((part, idx) => {
        if (part.type === "code") {
          return (
            <div key={idx} className="my-5 rounded-2xl overflow-hidden border border-border bg-slate-950 text-slate-100 shadow-md">
              <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Code2 size={13} className="text-primary" />
                  {part.lang || "code"}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Snippet</span>
              </div>
              <pre className="p-4 overflow-x-auto font-mono text-xs sm:text-sm leading-normal">
                <code>{part.value}</code>
              </pre>
            </div>
          );
        }

        // Render headings, lists, and paragraphs
        const textLines = part.value.split("\n");
        const renderedElements = [];
        let pBuffer = [];

        const flushP = (key) => {
          if (pBuffer.length > 0) {
            renderedElements.push(
              <p key={key} className="text-muted-foreground leading-relaxed my-3">
                {pBuffer.join(" ")}
              </p>
            );
            pBuffer = [];
          }
        };

        for (let j = 0; j < textLines.length; j++) {
          const l = textLines[j].trim();
          if (!l) {
            flushP(`p-${j}`);
            continue;
          }

          if (l.startsWith("## ")) {
            flushP(`p-before-h2-${j}`);
            renderedElements.push(
              <h2
                key={`h2-${j}`}
                className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-8 mb-3 pt-3 border-t border-border/50"
              >
                {l.replace(/^## /, "")}
              </h2>
            );
          } else if (l.startsWith("### ")) {
            flushP(`p-before-h3-${j}`);
            renderedElements.push(
              <h3 key={`h3-${j}`} className="text-lg font-bold text-foreground mt-6 mb-2">
                {l.replace(/^### /, "")}
              </h3>
            );
          } else if (l.startsWith("* ") || l.startsWith("- ")) {
            flushP(`p-before-li-${j}`);
            renderedElements.push(
              <li key={`li-${j}`} className="ml-5 list-disc text-muted-foreground leading-relaxed mb-1.5">
                <span
                  dangerouslySetInnerHTML={{
                    __html: l
                      .substring(2)
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
                      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-primary">$1</code>'),
                  }}
                />
              </li>
            );
          } else if (/^\d+\.\s/.test(l)) {
            flushP(`p-before-num-${j}`);
            renderedElements.push(
              <div key={`num-${j}`} className="ml-2 my-2 text-muted-foreground leading-relaxed">
                <span
                  dangerouslySetInnerHTML={{
                    __html: l
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
                      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-primary">$1</code>'),
                  }}
                />
              </div>
            );
          } else {
            pBuffer.push(l);
          }
        }
        flushP(`p-final-${idx}`);

        return <div key={idx}>{renderedElements}</div>;
      })}
    </div>
  );
}

export default function BlogPostClient({ post }) {
  const profile = usePortfolioProfile();
  const [copyStatus, setCopyStatus] = useState("");

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus("Link copied");
    } catch {
      setCopyStatus("Could not copy link");
    }
  };

  return (
    <div className="portfolio min-h-screen flex flex-col bg-background text-foreground">
      <Navbar profile={profile} />

      <main id="portfolio-main" tabIndex={-1} className="portfolio-shell flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
          </Link>
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
            {post.category}
          </span>
        </div>

        {/* Title & Metadata */}
        <header className="mb-8 space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {post.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/60">
            <div className="flex items-center gap-3">
              <img
                src={profile?.profileImage || "/profile.jpeg"}
                alt={post.author || "Birendra Singh Dhami"}
                className="w-10 h-10 rounded-full object-cover border border-border"
              />
              <div>
                <p className="text-xs font-bold text-foreground">
                  {post.author || "Birendra Singh Dhami"}
                </p>
                <p className="text-[11px] text-muted-foreground font-mono">
                  Full Stack Engineer • Lalitpur, Nepal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock size={13} /> {post.readTime || "5 min read"}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar size={13} />{" "}
                {new Date(post.publishedAt || Date.now()).toLocaleDateString("en-US", {
                  timeZone: "UTC",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="mb-10 rounded-3xl overflow-hidden border border-border bg-muted/40 shadow-sm">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full max-h-[420px] object-cover"
            />
          </div>
        )}

        {/* Share & Quick Bar */}
        <div className="mb-8 p-3 rounded-2xl bg-card border border-border flex items-center justify-between text-xs">
          <span className="text-muted-foreground font-medium flex items-center gap-1.5">
            <Share2 size={13} className="text-primary" /> Share this technical article:
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-muted hover:bg-muted/80 text-foreground transition-colors"
            >
              {copyStatus === "Link copied" ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
              <span role="status">{copyStatus || "Copy Link"}</span>
            </button>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent("https://birendrasinghdhami07.com.np/blog/" + encodeURIComponent(post.slug))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-muted hover:bg-muted/80 text-foreground transition-colors"
              title="Share on X / Twitter"
            >
              <Twitter size={13} />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://birendrasinghdhami07.com.np/blog/" + encodeURIComponent(post.slug))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-muted hover:bg-muted/80 text-foreground transition-colors"
              title="Share on LinkedIn"
            >
              <Linkedin size={13} />
            </a>
          </div>
        </div>

        {/* Article Body Content */}
        <article className="prose prose-slate dark:prose-invert max-w-none mb-12">
          <RenderContent content={post.content} />
        </article>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="pt-6 border-t border-border flex flex-wrap items-center gap-2 mb-10">
            <span className="text-xs text-muted-foreground font-mono mr-1 flex items-center gap-1">
              <Tag size={12} /> Tags:
            </span>
            {post.tags.map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-xl bg-muted text-muted-foreground text-xs font-mono border border-border/60"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Author Bio Box */}
        <div className="p-6 rounded-3xl bg-card border border-border flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-10">
          <img
            src={profile?.profileImage || "/profile.jpeg"}
            alt="Birendra Singh Dhami"
            className="w-16 h-16 rounded-2xl object-cover border border-border shrink-0"
          />
          <div className="space-y-1.5 text-center sm:text-left">
            <h4 className="font-bold text-base text-foreground">
              Written by Birendra Singh Dhami
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Full Stack Developer with 2+ years of production experience building high-throughput React, Next.js, and Node.js solutions at JavTech Infosys. Currently open for remote roles and consulting.
            </p>
            <div className="pt-2 flex items-center justify-center sm:justify-start gap-3 text-xs">
              <Link href="/contact" className="text-primary hover:underline font-semibold">
                Get in Touch →
              </Link>
              <span className="text-border">•</span>
              <Link href="/projects" className="text-muted-foreground hover:text-foreground">
                View Case Studies
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-8 px-4 rounded-3xl bg-primary/5 border border-primary/20 space-y-3">
          <h3 className="text-lg font-bold">Have questions or want to collaborate?</h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            I'm currently available for full-time remote roles, contracting, and architecture consultations.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <Link href="/contact" className="portfolio-button" style={{ margin: 0 }}>
              Let's Talk <ArrowRight size={14} />
            </Link>
            <Link href="/blog" className="portfolio-button portfolio-button-outline" style={{ margin: 0 }}>
              Read More Articles
            </Link>
          </div>
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
