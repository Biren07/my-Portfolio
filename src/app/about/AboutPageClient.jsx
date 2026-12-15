"use client";

import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { usePortfolioProfile } from "@/hooks/use-portfolio";
import "@/app/portfolio.css";

export default function AboutPageClient() {
  const profile = usePortfolioProfile();

  return (
    <div className="portfolio min-h-screen flex flex-col bg-background text-foreground">
      <Navbar profile={profile} />

      <main id="portfolio-main" tabIndex={-1} className="flex-1 py-10">
        <div className="portfolio-shell mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-3 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                About the Developer
              </span>
              <h1 className="text-3xl font-extrabold mt-1">Background &amp; Expertise</h1>
            </div>
            {profile.calendlyUrl && (
              <a
                href={profile.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="portfolio-button"
                style={{ margin: 0 }}
              >
                <Calendar size={15} aria-hidden="true" /> Book a Call
              </a>
            )}
          </div>
        </div>

        <AboutSection profile={profile} />

        <div className="portfolio-shell">
          <SkillsSection />
        </div>

        <TestimonialsSection />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
