"use client";

import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { HeroSection } from "@/components/HeroSection";
import { CompanyTrustStrip } from "@/components/CompanyTrustStrip";
import { RemoteWorkWidget } from "@/components/RemoteWorkWidget";
import { AboutSection, ExperienceSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { RemoteWorkflowSection } from "@/components/RemoteWorkflowSection";
import { GsapAnimations } from "@/components/GsapAnimations";
import { BlogSection } from "@/components/BlogSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { usePortfolioProfile, usePortfolioProjects } from "@/hooks/use-portfolio";
import "./portfolio.css";

export default function HomePage() {
  const profile = usePortfolioProfile();
  const { projects } = usePortfolioProjects();

  return (
    <div className="portfolio">
      <ScrollProgress />
      <GsapAnimations />
      <Navbar profile={profile} />
      <main id="portfolio-main" tabIndex={-1}>
        <HeroSection profile={profile} />
        <CompanyTrustStrip />
        <RemoteWorkWidget profile={profile} />
        <AboutSection profile={profile} />
        <ProjectsSection projects={projects} />
        <RemoteWorkflowSection />
        <div className="portfolio-background">
          <div className="portfolio-shell portfolio-background-grid">
            <SkillsSection />
            <ExperienceSection profile={profile} />
          </div>
        </div>
        <CertificatesSection />
        <BlogSection />
        <TestimonialsSection />
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
