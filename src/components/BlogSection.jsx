"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Calendar, ArrowUpRight } from "lucide-react";
import { defaultBlogPosts } from "@/lib/seedData";
import { getBlogs } from "@/services/api";
import "./BlogSection.css";

export function BlogSection() {
  const [posts, setPosts] = useState(defaultBlogPosts);

  useEffect(() => {
    let isMounted = true;
    async function loadPosts() {
      try {
        const res = await getBlogs();
        if (res.ok) {
          const data = await res.json();
          if (isMounted && Array.isArray(data) && data.length > 0) {
            setPosts(data);
          }
        }
      } catch (err) {
        // Fallback to default
      }
    }
    loadPosts();
    return () => {
      isMounted = false;
    };
  }, []);

  const featuredPosts = posts.slice(0, 3);

  return (
    <section className="portfolio-section" id="blog" aria-labelledby="blog-heading">
      <div className="portfolio-shell">
        <div className="portfolio-work-heading">
          <div>
            <p className="portfolio-tag">Technical Blog</p>
            <h2 id="blog-heading" className="portfolio-section-title">
              Engineering Insights &amp; Articles
            </h2>
            <p className="portfolio-section-intro">
              Deep dives into Next.js 14 App Router, system architecture, database performance, and real-world engineering trade-offs.
            </p>
          </div>
          <Link href="/blog" className="portfolio-button portfolio-button-outline">
            All Articles <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="blog-grid">
          {featuredPosts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <div className="blog-cover-wrap">
                <div className="blog-cover">
                  <img
                    src={post.coverImage || "/projects/gold.png"}
                    alt={post.title}
                    loading="lazy"
                  />
                </div>
                {post.category && (
                  <span className="portfolio-project-category-badge">{post.category}</span>
                )}
              </div>

              <div className="blog-body">
                <div className="blog-meta">
                  <span>
                    <Clock size={14} aria-hidden="true" /> {post.readTime || "5 min read"}
                  </span>
                  <span aria-hidden="true">•</span>
                  <span>
                    <Calendar size={14} aria-hidden="true" />{" "}
                    {new Date(post.publishedAt || Date.now()).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="blog-summary">{post.summary}</p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="portfolio-text-link blog-read-link"
                  aria-label={`Read article: ${post.title}`}
                >
                  Read Article <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
