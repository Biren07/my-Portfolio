import { ArrowUpRight, Building2 } from "lucide-react";
import { WORK_EXPERIENCE } from "@/lib/experience";
import "./CompanyTrustStrip.css";

export function CompanyTrustStrip() {
  return (
    <section className="trust-strip" aria-label="Companies and teams worked with">
      <div className="portfolio-shell trust-strip-inner">
        <span className="trust-strip-label">
          <Building2 size={14} aria-hidden="true" />
          Experience &amp; Teams
        </span>

        <div className="trust-chip-list">
          {WORK_EXPERIENCE.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="trust-chip"
            >
              <span>{item.company}</span>
              <span className="trust-chip-location">
                · {item.location.replace(" (Remote)", "")}
              </span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
