"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Award } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExperienceSection } from "@/components/AboutSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { usePortfolioProfile } from "@/hooks/use-portfolio";
import "@/app/portfolio.css";

export default function ExperiencePageClient() {
  const profile = usePortfolioProfile();

  return (
    <div className="portfolio min-h-screen flex flex-col bg-background text-foreground">
      <Navbar profile={profile} />

      <main id="portfolio-main" tabIndex={-1} className="portfolio-shell flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-3 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Career &amp; Credentials
              </span>
              <h1 className="text-3xl font-extrabold mt-1">Work Experience &amp; Certifications</h1>
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
                Hands-on production software engineering, professional employment timeline, and verified technical credentials.
              </p>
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

        <div className="p-8 rounded-3xl bg-card border border-border mb-12 shadow-xs">
          <ExperienceSection profile={profile} />
        </div>

        <div className="mt-8">
          <div className="mb-6">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Award className="w-4 h-4" /> Verified Credentials
            </span>
            <h2 className="text-2xl font-bold mt-1">Certifications &amp; Diplomas</h2>
          </div>
          <CertificatesSection />
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
