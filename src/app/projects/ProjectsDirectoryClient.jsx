"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Search, Calendar, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectImage } from "@/components/ProjectsSection";
import { GsapAnimations } from "@/components/GsapAnimations";
import { usePortfolioProfile, usePortfolioProjects } from "@/hooks/use-portfolio";
import { projectActions, projectHref } from "@/lib/portfolioProjects";
import "@/app/portfolio.css";

gsap.registerPlugin(ScrollTrigger, Flip);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ProjectsDirectoryClient({ initialSearch = "" }) {
  const profile = usePortfolioProfile();
  const { projects } = usePortfolioProjects();

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const categories = ["All", ...new Set(projects.map((project) => project.category).filter(Boolean))];
  const category = categories.includes(activeCategory) ? activeCategory : "All";
  const search = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        category === "All" ||
        project.category?.toLowerCase() === category.toLowerCase();
      const matchesSearch =
        !search ||
        project.title?.toLowerCase().includes(search) ||
        project.description?.toLowerCase().includes(search) ||
        (Array.isArray(project.tags) &&
          project.tags.some((tag) => tag.toLowerCase().includes(search)));
      return matchesCategory && matchesSearch;
    });
  }, [projects, category, search]);

  const gridRef = useRef(null);
  const flipStateRef = useRef(null);

  function handleCategory(cat) {
    if (cat === category || prefersReducedMotion() || !gridRef.current) {
      setActiveCategory(cat);
      return;
    }
    flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll(".portfolio-project"));
    setActiveCategory(cat);
  }

  // Initial scroll reveal for project cards (local, same pattern as homepage)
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

  // Flip-animate category layout changes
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
  }, [category]);

  return (
    <div className="portfolio">
      <GsapAnimations />
      <Navbar profile={profile} />

      <main id="portfolio-main" tabIndex={-1} className="portfolio-shell projects-page">
        <Link href="/" className="projects-back">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Home
        </Link>

        <div className="portfolio-work-heading">
          <div>
            <p className="portfolio-tag">Production Portfolio</p>
            <h1 className="portfolio-section-title">
              Engineering Projects &amp; <span>Case Studies</span>
            </h1>
            <p className="portfolio-section-intro">
              Full-stack web applications, scalable REST APIs, and modern user experiences built for real businesses and clients.
            </p>
          </div>

          <div className="projects-availability">
            <span className="projects-availability-dot" aria-hidden="true" />
            <div className="projects-availability-text">
              <strong>Available for Remote Roles</strong>
              <span>US / EU timezone overlap</span>
            </div>
            <a
              href={profile.calendlyUrl || "/contact"}
              className="portfolio-button projects-availability-cta"
              {...(profile.calendlyUrl ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <Calendar size={15} aria-hidden="true" /> {profile.calendlyUrl ? "Book a call" : "Contact me"}
            </a>
          </div>
        </div>

        <div className="projects-toolbar">
          <div className="portfolio-filters" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => handleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              aria-label="Search projects"
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech or name..."
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="projects-empty">
            <strong>No projects matched your search</strong>
            <p>Try another keyword or category filter.</p>
          </div>
        ) : (
          <div className="portfolio-project-grid" ref={gridRef}>
            {filteredProjects.map((project) => {
              const { demo, repository } = projectActions(project);
              const href = projectHref(project);
              const tags = Array.isArray(project.tags) ? project.tags : [];

              return (
                <article className="portfolio-project" key={href}>
                  <div className="portfolio-project-media-wrap">
                    <ProjectImage project={project} className="portfolio-project-media" />
                    {project.category && (
                      <span className="portfolio-project-category-badge">{project.category}</span>
                    )}
                  </div>

                  <div className="portfolio-project-body">
                    <div className="portfolio-project-card-header">
                      <h3><Link href={href}>{project.title}</Link></h3>
                      {project.metrics && project.metrics.length > 0 && (
                        <span className="portfolio-project-metric-pill" title={project.metrics[0].label}>
                          <Zap size={11} aria-hidden="true" /> {project.metrics[0].value}
                        </span>
                      )}
                    </div>
                    <p>{project.description}</p>

                    {tags.length > 0 && (
                      <div className="portfolio-project-tags">
                        {tags.slice(0, 4).map((tag, idx) => (
                          <span key={idx} className="portfolio-project-tag">{tag}</span>
                        ))}
                        {tags.length > 4 && (
                          <span className="portfolio-project-tag">+{tags.length - 4}</span>
                        )}
                      </div>
                    )}

                    <div className="portfolio-project-actions">
                      <Link
                        className="portfolio-text-link"
                        href={href}
                        aria-label={`View case study: ${project.title}`}
                      >
                        View Case Study <ArrowRight size={14} aria-hidden="true" />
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
        )}
      </main>

      <Footer profile={profile} />
    </div>
  );
}
