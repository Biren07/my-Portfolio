import Link from "next/link";
import {
  ArrowRight, BriefcaseBusiness, Building2, Code2, Database, FolderOpen,
  Globe2, Layers, Leaf, Play, Rocket, Zap,
} from "lucide-react";
import { ResumeButton } from "./HeroSection";
import {
  WORK_EXPERIENCE,
  formatExperienceDateRange,
  getTotalExperienceLabel,
} from "@/lib/experience";
import "./AboutSection.css";

const practice = [
  { Icon: Code2, name: "Interfaces", detail: "React and Next.js", tech: "React", tone: "blue" },
  { Icon: Database, name: "Backend APIs", detail: "Node.js, NestJS & Express", tech: "Express", tone: "purple" },
  { Icon: Leaf, name: "Data models", detail: "PostgreSQL & MongoDB", tech: "MongoDB", tone: "green" },
  { Icon: Zap, name: "Integrations", detail: "Payments and real-time updates", tech: "Khalti", tone: "violet" },
];

export function AboutSection({ profile }) {
  const trackRecord = [
    [Rocket, "Experience", getTotalExperienceLabel("2024-11") + " Years"],
    [FolderOpen, "Shipped Projects", (profile.stats?.shippedProjects || "6+") + " Projects"],
    [Globe2, "Remote Teams", "Australia & Nepal"],
    [Layers, "Tech Stack", "Next.js, NestJS, Postgres"],
  ];

  return (
    <section className="portfolio-about" id="about" aria-labelledby="portfolio-about">
      <div className="portfolio-shell">
        <div className="about-layout">
          <div className="about-intro">
            <p className="portfolio-tag">About me</p>
            <h2 className="portfolio-section-title" id="portfolio-about">
              Building Scalable Solutions <span>with Clean Code.</span>
            </h2>
            <p className="about-bio whitespace-pre-line">{profile.bio}</p>
            <div className="portfolio-actions about-actions">
              <ResumeButton resume={profile.resume} />
              <Link href="/projects" className="about-projects-link">
                <span><Play size={15} fill="currentColor" aria-hidden="true" /></span>
                View portfolio
              </Link>
            </div>
          </div>

          <div className="about-track">
            <div className="about-track-header">
              <div>
                <p className="about-track-kicker"><BriefcaseBusiness size={16} aria-hidden="true" /> My work experience</p>
                <h3>Production Track Record</h3>
              </div>
              <span className="about-status">Open to work</span>
            </div>

            <dl className="about-metrics">
              {trackRecord.map(([Icon, label, value]) => (
                <div className="about-metric" key={label}>
                  <span className="about-icon"><Icon size={22} strokeWidth={1.9} aria-hidden="true" /></span>
                  <div><dt>{label}</dt><dd>{value}</dd></div>
                </div>
              ))}
            </dl>

            <p className="about-track-note"><Zap size={17} aria-hidden="true" /> Focused on fast interfaces, reliable APIs, and maintainable TypeScript.</p>
          </div>
        </div>

        <ul className="about-practice" aria-label="Explore projects by technology">
          {practice.map(({ Icon, name, detail, tech, tone }) => (
            <li key={name} data-tone={tone}>
              <Link href={"/projects?tech=" + encodeURIComponent(tech)}>
                <span className="about-icon"><Icon size={22} strokeWidth={1.9} aria-hidden="true" /></span>
                <span className="about-practice-label"><strong>{name}</strong><small>{detail}</small></span>
                <span className="about-practice-arrow"><ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="portfolio-section" id="experience" aria-labelledby="portfolio-experience">
      <p className="portfolio-tag" style={{ margin: 0 }}>My journey</p>
      <h2 className="portfolio-section-title" id="portfolio-experience">Professional <span>experience</span></h2>
      <ol className="portfolio-timeline">
        {WORK_EXPERIENCE.map((item) => (
          <li key={item.id}>
            <p className="portfolio-timeline-date">
              {formatExperienceDateRange(item.badge, item.start, item.end)}
            </p>
            <h3>{item.role}</h3>
            <p>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="hover:underline font-medium text-foreground"
              >
                {item.company}
              </a>
              {item.companyNote ? ` ${item.companyNote}` : ""} · {item.location}
            </p>
          </li>
        ))}
      </ol>
      <a href="/#certificates" className="portfolio-experience-link">
        <span className="portfolio-tile-icon"><Building2 size={20} aria-hidden="true" /></span>
        <span><strong>Professional credentials</strong><small>View certificates</small></span>
        <ArrowRight size={17} aria-hidden="true" />
      </a>
    </section>
  );
}
