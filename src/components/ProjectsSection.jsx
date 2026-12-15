"use client";

import { ArrowDown, ArrowRight, ImageOff, Maximize2, ExternalLink, Github, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { projectActions, projectHref, projectKey } from "@/lib/portfolioProjects";

gsap.registerPlugin(ScrollTrigger, Flip);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ProjectImage({ project, className, expand = false }) {
  const [failed, setFailed] = useState(null);
  const image = project.image && project.image !== failed ? project.image : null;
  return (
    <div className={className}>
      {image ? (
        <img src={image} alt={`${project.title} interface`} loading="lazy" onError={() => setFailed(image)} />
      ) : (
        <span className="portfolio-project-placeholder"><ImageOff size={20} aria-hidden="true" /> Screenshot unavailable</span>
      )}
      {expand && image && (
        <a href={image} className="portfolio-detail-expand" target="_blank" rel="noreferrer" aria-label="Open full-size project screenshot">
          <Maximize2 size={18} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

const all = "All";
const overviewCount = 6;

export function ProjectsSection({ projects }) {
  const [filter, setFilter] = useState(all);
  const [expanded, setExpanded] = useState(false);
  const categories = [...new Set(projects.map((project) => project.category).filter(Boolean))];
  const selected = categories.includes(filter) ? filter : all;
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  const matching = selected === all ? ordered : ordered.filter((project) => project.category === selected);
  const visible = selected === all && !expanded ? matching.slice(0, overviewCount) : matching;

  const gridRef = useRef(null);
  const flipStateRef = useRef(null);

  // Capture card layout before a filter/expand change so Flip can animate
  // the survivors into their new positions (and fade entering/leaving cards).
  function captureFlip() {
    if (prefersReducedMotion() || !gridRef.current) return;
    flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll(".portfolio-project"));
  }
  function handleFilter(category) {
    if (category === selected) return;
    captureFlip();
    setFilter(category);
  }
  function handleToggleExpanded() {
    captureFlip();
    setExpanded((value) => !value);
  }

  // Initial scroll reveal for project cards (local, so Flip transitions and
  // this entrance never fight over the same transforms).
  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) return undefined;
    const cards = Array.from(gridRef.current.querySelectorAll(".portfolio-project"))
      .filter((card) => !card.dataset.gsapReveal);
    if (!cards.length) return undefined;
    cards.forEach((card) => { card.dataset.gsapReveal = "1"; });
    gsap.set(cards, { opacity: 0, y: 28 });
    const triggers = ScrollTrigger.batch(cards, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        overwrite: true,
        clearProps: "transform",
      }),
    });
    ScrollTrigger.refresh();
    return () => { triggers.forEach((trigger) => trigger.kill()); };
  }, [projects]);

  // Flip-animate filter / expand layout changes
  useEffect(() => {
    const state = flipStateRef.current;
    flipStateRef.current = null;
    if (!state) return undefined;
    const tween = Flip.from(state, {
      duration: 0.55,
      ease: "power3.inOut",
      absolute: true,
      nested: true,
      stagger: 0.03,
      onEnter: (elements) => gsap.fromTo(elements,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", overwrite: "auto" }),
      onLeave: (elements) => gsap.to(elements,
        { opacity: 0, scale: 0.92, duration: 0.25, ease: "power2.in", overwrite: "auto" }),
      onComplete: () => {
        if (gridRef.current) {
          gsap.set(gridRef.current.querySelectorAll(".portfolio-project"), { opacity: 1, clearProps: "transform" });
        }
        ScrollTrigger.refresh();
      },
    });
    return () => { tween.kill(); };
  }, [selected, expanded]);

  return (
    <section id="projects" className="portfolio-shell portfolio-section" aria-labelledby="portfolio-work">
      <div className="portfolio-work-heading">
        <div>
          <p className="portfolio-tag">My projects</p>
          <h2 className="portfolio-section-title" id="portfolio-work">Some of my featured <span>projects</span></h2>
          <p className="portfolio-section-intro">Browse the web applications I’ve built, from online stores to job portals.</p>
        </div>
        <div className="portfolio-filters" role="group" aria-label="Filter projects">
          {[all, ...categories].map((category) => (
            <button key={category} type="button" aria-pressed={selected === category}
              onClick={() => handleFilter(category)}>{category}</button>
          ))}
        </div>
      </div>
      <p className="portfolio-visually-hidden" role="status">{visible.length} projects shown</p>
      <div className="portfolio-project-grid" id="portfolio-project-grid" ref={gridRef}>
        {visible.map((project) => {
          const { demo, repository } = projectActions(project);
          return (
            <article className="portfolio-project" key={projectKey(project)}>
              <div className="portfolio-project-media-wrap">
                <ProjectImage project={project} className="portfolio-project-media" />
                {project.category && (
                  <span className="portfolio-project-category-badge">{project.category}</span>
                )}
              </div>
              <div className="portfolio-project-body">
                <div className="portfolio-project-card-header">
                  <h3>{project.title}</h3>
                  {project.metrics && project.metrics.length > 0 && (
                    <span className="portfolio-project-metric-pill" title={project.metrics[0].label}>
                      <Zap size={11} aria-hidden="true" /> {project.metrics[0].value}
                    </span>
                  )}
                </div>
                <p>{project.description}</p>

                {project.tags && project.tags.length > 0 && (
                  <div className="portfolio-project-tags">
                    {project.tags.slice(0, 4).map((tag, idx) => (
                      <span key={idx} className="portfolio-project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="portfolio-project-actions">
                  <Link className="portfolio-text-link" href={projectHref(project)} aria-label={`View case study: ${project.title}`}>
                    Case study <ArrowRight size={14} aria-hidden="true" />
                  </Link>

                  <div className="portfolio-project-links">
                    {demo && (
                      <a
                        href={demo}
                        target="_blank"
                        rel="noreferrer"
                        className="portfolio-project-quick-link"
                        title="Open Live Application"
                      >
                        <ExternalLink size={12} aria-hidden="true" /> Live
                      </a>
                    )}
                    {repository && (
                      <a
                        href={repository}
                        target="_blank"
                        rel="noreferrer"
                        className="portfolio-project-quick-link"
                        title="View GitHub Repository"
                      >
                        <Github size={12} aria-hidden="true" /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {selected === all && matching.length > overviewCount && (
        <button className="portfolio-more portfolio-text-link" type="button" aria-expanded={expanded}
          aria-controls="portfolio-project-grid" onClick={handleToggleExpanded}>
          {expanded ? "Show fewer projects" : "Show all projects"} <ArrowDown size={16} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}

export function ProjectNotes({ projects }) {
  const notes = projects.filter((project) => project.featured).slice(0, 3);
  if (!notes.length) return null;

  return (
    <section className="portfolio-shell portfolio-section" id="notes" aria-labelledby="portfolio-notes">
      <p className="portfolio-tag">Project notes</p>
      <h2 className="portfolio-section-title" id="portfolio-notes">A closer look at <span>my work</span></h2>
      <div className="portfolio-notes-grid">
        {notes.map((project) => (
          <Link href={projectHref(project)} className="portfolio-note" key={projectKey(project)}>
            <ProjectImage project={project} className="portfolio-note-media" />
            <span><small>{project.category}</small><strong>{project.title}</strong></span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
