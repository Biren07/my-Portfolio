"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  Code2,
  Globe2,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Star,
  Zap,
} from "lucide-react";
import "./RemoteWorkWidget.css";

const kathmanduTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kathmandu",
  hour: "numeric",
  minute: "2-digit",
});

const categories = [
  {
    title: "Full-Time Remote",
    description: "Full-stack development",
    engagement: "Full-Time Remote Role",
    action: "Discuss a role",
    tone: "blue",
    Icon: BriefcaseBusiness,
  },
  {
    title: "Contract Projects",
    description: "Feature delivery and integrations",
    engagement: "Contract / Freelance Project",
    action: "Discuss a project",
    tone: "green",
    Icon: Code2,
    featured: true,
  },
  {
    title: "Technical Consulting",
    description: "Architecture and code reviews",
    engagement: "Technical Consultation",
    action: "Talk through an idea",
    tone: "purple",
    Icon: LayoutGrid,
  },
];

export function RemoteWorkWidget({ profile }) {
  const [nepalTime, setNepalTime] = useState("");
  const { phone, whatsapp, calendlyUrl, availability } = profile;
  const whatsappNumber = (whatsapp || phone || "").replace(/\D/g, "");
  const whatsappUrl = whatsappNumber ? "https://wa.me/" + whatsappNumber : null;
  const bookingLink = /^https?:\/\//i.test(calendlyUrl || "") ? calendlyUrl : null;

  useEffect(() => {
    const updateTime = () => setNepalTime(kathmanduTime.format(new Date()));
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  const cards = [
    ...categories,
    {
      title: "Direct Messaging",
      description: whatsappUrl ? "For quick questions" : "Send a general inquiry",
      engagement: "General Collaboration",
      href: whatsappUrl,
      action: whatsappUrl ? "Open WhatsApp" : "Get in touch",
      tone: "amber",
      Icon: MessageCircle,
    },
  ];

  return (
    <section className="portfolio-shell availability-panel" id="availability" aria-labelledby="availability-heading">
      <div className="availability-header">
        <div className="availability-intro">
          <span className="availability-icon availability-intro-icon">
            <BriefcaseBusiness size={26} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <div>
            <h2 id="availability-heading">
              {availability || "Available for Full-Time Remote Roles & Contracts"}
            </h2>
            <p>Open to full-stack roles, project-based contracts, and technical consulting with global teams.</p>
          </div>
        </div>

        <div className="availability-actions">
          <div className="availability-pill availability-clock">
            <Clock3 size={18} aria-hidden="true" />
            <div><span>Kathmandu time</span><strong>{nepalTime || "UTC+5:45"}</strong></div>
          </div>
        </div>
      </div>

      <div className="availability-body">
        <div className="availability-heading-row">
          <h3><LayoutGrid size={18} aria-hidden="true" /> Ways to Work Together</h3>
          <Link href="/projects" className="availability-text-link">
            View projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <ul className="availability-grid">
          {cards.map(({ title, description, engagement, href, action, tone, Icon, featured }) => {
            const label = <>{action} <ArrowRight size={15} aria-hidden="true" /></>;
            return (
              <li className="availability-card" data-tone={tone} data-featured={featured || undefined} key={engagement}>
                {featured && <span className="availability-featured"><Star size={14} aria-hidden="true" /> Milestone-based</span>}
                <div className="availability-card-content">
                  <span className="availability-icon"><Icon size={22} strokeWidth={1.9} aria-hidden="true" /></span>
                  <div><h4>{title}</h4><p>{description}</p></div>
                </div>
                {href ? (
                  <a className="availability-card-link" href={href} target="_blank" rel="noreferrer">{label}</a>
                ) : (
                  <Link className="availability-card-link" href={"/contact?engagement=" + encodeURIComponent(engagement) + "#contact"}>
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="availability-footer">
          <ul>
            <li><MapPin className="availability-green" size={18} aria-hidden="true" /> Based in Nepal</li>
            <li><Zap className="availability-amber" size={18} aria-hidden="true" /> Flexible engagements</li>
            <li><Globe2 size={18} aria-hidden="true" /> US, Europe &amp; Australia overlap</li>
          </ul>
          {bookingLink ? (
            <a className="availability-cta" href={bookingLink} target="_blank" rel="noreferrer">
              <CalendarDays size={18} aria-hidden="true" /> Book a call <ArrowRight size={17} aria-hidden="true" />
            </a>
          ) : (
            <Link className="availability-cta" href="/contact#contact">
              <MessageCircle size={18} aria-hidden="true" /> Get in touch <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
