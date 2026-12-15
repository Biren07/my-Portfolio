"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  CircleCheck,
  Calendar,
  Mail,
  Zap,
  Target,
  Cpu,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectImage } from "@/components/ProjectsSection";
import { usePortfolioProfile } from "@/hooks/use-portfolio";
import { projectActions, projectHighlights } from "@/lib/portfolioProjects";
import "../../portfolio.css";

export default function ProjectDetailClient({ project }) {
  const profile = usePortfolioProfile();

  return (
    <div className="portfolio">
      <Navbar profile={profile} />
      <main id="portfolio-main" tabIndex={-1} className="portfolio-shell portfolio-detail">
        <Link className="portfolio-text-link" href="/projects">
          <ArrowLeft size={17} aria-hidden="true" /> Back to all projects
        </Link>
        <ProjectDetail project={project} profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

function ProjectDetail({ project, profile }) {
  const { demo, repository } = projectActions(project);
  const highlights =
    project.highlights && project.highlights.length > 0
      ? project.highlights
      : projectHighlights(project);
  const tags = project.tags || [];
  const metrics = project.metrics || [];

  return (
    <article className="space-y-12">
      {/* Hero Header */}
      <div className="portfolio-detail-hero">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {project.category && <p className="portfolio-tag" style={{ margin: 0 }}>{project.category}</p>}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.25rem 0.65rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: 600,
                background: "rgba(16, 185, 129, 0.12)",
                color: "#10b981",
                border: "1px solid rgba(16, 185, 129, 0.25)",
              }}
            >
              <Cpu size={13} /> {project.role || "Full Stack Engineer"}
            </span>
          </div>

          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <div className="portfolio-actions">
            {demo && (
              <a className="portfolio-button" href={demo} target="_blank" rel="noreferrer">
                Live demo <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
            {repository && (
              <a
                className="portfolio-button portfolio-button-outline"
                href={repository}
                target="_blank"
                rel="noreferrer"
              >
                GitHub code <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
            {profile?.calendlyUrl && (
              <a
                className="portfolio-button portfolio-button-outline"
                href={profile.calendlyUrl}
                target="_blank"
                rel="noreferrer"
              >
                Discuss this project
              </a>
            )}
          </div>
        </div>
        <figure className="portfolio-detail-stage">
          <ProjectImage project={project} className="portfolio-detail-image" expand />
        </figure>
      </div>

      {/* Metrics Row (if present) */}
      {metrics.length > 0 && (
        <section aria-label="Key project metrics">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {metrics.map((m, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-card border border-border shadow-2xs flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </span>
                  <BarChart3 className="w-4 h-4 text-primary" />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold text-foreground font-mono">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Problem & Solution Case Study Section */}
      {(project.problem || project.solution) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Case Study Problem & Solution">
          {project.problem && (
            <div className="p-6 sm:p-7 rounded-3xl bg-card border border-border flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold">The Challenge / Problem</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
              </div>
            </div>
          )}

          {project.solution && (
            <div className="p-6 sm:p-7 rounded-3xl bg-card border border-border flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold">The Engineering Solution</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Highlights & Tech Stack */}
      {(highlights.length > 0 || tags.length > 0) && (
        <div className="portfolio-detail-info">
          {highlights.length > 0 && (
            <section>
              <h2>Key features &amp; Architecture</h2>
              <ul className="portfolio-detail-features">
                {highlights.map((highlight) => (
                  <li key={highlight}>
                    <CircleCheck size={18} aria-hidden="true" /> {highlight}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {tags.length > 0 && (
            <section>
              <h2>Tech stack</h2>
              <ul className="portfolio-detail-tags">
                {tags.map((tag, index) => (
                  <li key={`${tag}-${index}`}>{tag}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Client / Recruiter CTA Card */}
      <div className="p-8 rounded-3xl bg-card border border-border flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="space-y-1 text-center md:text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
            Hire for Remote Roles or Contract
          </span>
          <h3 className="text-xl font-bold">Need a system architected like this?</h3>
          <p className="text-xs text-muted-foreground max-w-xl">
            I engineer production-grade web applications with modern architecture, rapid delivery, and clean code.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={profile?.calendlyUrl || "/#contact"}
            className="portfolio-button"
            style={{ margin: 0 }}
          >
            <Calendar size={16} aria-hidden="true" /> Book a Quick Call
          </a>
          <Link
            href="/#contact"
            className="portfolio-button portfolio-button-outline"
            style={{ margin: 0 }}
          >
            <Mail size={16} aria-hidden="true" /> Send Message
          </Link>
        </div>
      </div>
    </article>
  );
}
