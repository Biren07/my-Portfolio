"use client";

import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";
import { RemoteWorkWidget } from "@/components/RemoteWorkWidget";
import { GsapAnimations } from "@/components/GsapAnimations";
import { usePortfolioProfile } from "@/hooks/use-portfolio";
import "@/app/portfolio.css";

export default function ContactPageClient({ engagement }) {
  const profile = usePortfolioProfile();

  return (
    <div className="portfolio">
      <GsapAnimations />
      <Navbar profile={profile} />

      <main id="portfolio-main" tabIndex={-1}>
        <div className="portfolio-shell contact-page-header">
          <Link href="/" className="projects-back">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Home
          </Link>
          <div className="portfolio-work-heading">
            <div>
              <p className="portfolio-tag">Direct Communication</p>
              <h1 className="portfolio-section-title">
                Get In Touch &amp; <span>Hire</span>
              </h1>
              <p className="portfolio-section-intro">
                Available for full-time remote developer roles, high-impact contract work, or technical discussions.
              </p>
            </div>
            {profile.calendlyUrl && (
              <a
                href={profile.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="portfolio-button"
              >
                <Calendar size={15} aria-hidden="true" /> Schedule 15-Min Call
              </a>
            )}
          </div>
        </div>

        <ContactSection profile={profile} engagement={engagement} />
        <RemoteWorkWidget profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
