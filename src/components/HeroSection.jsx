import Link from "next/link";
import { ArrowRight, Download, Calendar, MapPin } from "lucide-react";
import { useState } from "react";
import { defaultProfile } from "@/lib/seedData";
import { TechnologyIcon } from "./TechnologyIcon";
import { Hero3D } from "./Hero3D";
import "./HeroSection.css";

const featuredStack = [
  ["React", "react"], ["Next.js", "nextjs"], ["Node.js", "nodejs"],
  ["NestJS", "nestjs"], ["TypeScript", "typescript"], ["PostgreSQL", "postgresql"],
];

export function ResumeButton({ resume, outline = false }) {
  const local = resume?.startsWith("/") && !resume.startsWith("//");
  if (!resume) return null;
  return (
    <a className={outline ? "portfolio-button portfolio-button-outline" : "portfolio-button"}
      href={resume} download={local || undefined} target={local ? undefined : "_blank"} rel={local ? undefined : "noreferrer"}>
      Download résumé <Download size={16} aria-hidden="true" />
    </a>
  );
}

export function PortfolioPortrait({ profile, priority = false }) {
  const [failedImage, setFailedImage] = useState(null);
  const savedImage = profile.profileImage;
  const useSavedImage = savedImage && savedImage !== "/profile.jpeg" &&
    savedImage !== "/portfolio/portrait.webp" && savedImage !== failedImage;
  const image = useSavedImage ? savedImage : defaultProfile.profileImage;
  return (
    <div className="hero-portrait">
      <img src={image} alt={profile.name}
        fetchPriority={priority ? "high" : undefined} loading={priority ? undefined : "lazy"}
        onError={image !== defaultProfile.profileImage ? () => setFailedImage(image) : undefined} />
    </div>
  );
}

export function HeroSection({ profile }) {
  const displayName = profile.name || defaultProfile.name;
  const headline = profile.headline?.trim();
  const description = headline && headline !== "Hey, I'm Birendra Dhami. Full Stack Developer."
    ? headline
    : defaultProfile.headline;
  const availability = profile.availability?.trim();
  const status = /^Available for Full-Time Remote (?:Roles & Contracts|& Contract Roles)$/i.test(availability || "")
    ? "Open to remote work"
    : availability;

  return (
    <section className="portfolio-hero" id="hero" aria-labelledby="portfolio-name">
      <Hero3D />
      <div className="portfolio-shell portfolio-hero-grid">
        <div>
          {(profile.location || status) && (
            <div className="hero-meta">
              {profile.location && (
                <span className="hero-location"><MapPin size={15} aria-hidden="true" /> {profile.location}</span>
              )}
              {status && <span className="hero-availability">{status}</span>}
            </div>
          )}

          <h1 className="hero-name" id="portfolio-name">{displayName}</h1>
          <p className="hero-role">{profile.title || defaultProfile.title}</p>
          <p className="hero-description">{description}</p>

          <div className="portfolio-actions hero-actions">
            <Link className="portfolio-button" href="/projects">
              View projects <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <ResumeButton resume={profile.resume} outline />
            {profile.calendlyUrl && (
              <a
                className="portfolio-button portfolio-button-outline"
                href={profile.calendlyUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Calendar size={15} aria-hidden="true" /> Book a call
              </a>
            )}
          </div>

          <div className="hero-stack">
            <span className="hero-stack-label">Core stack</span>
            <ul className="hero-stack-list" aria-label="Core technologies">
              {featuredStack.map(([name, icon]) => (
                <li key={name} title={name}>
                  <span className="portfolio-visually-hidden">{name}</span>
                  <TechnologyIcon name={icon} size={22} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PortfolioPortrait profile={profile} priority />
      </div>
    </section>
  );
}
