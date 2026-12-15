"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FileBadge } from "lucide-react";
import { defaultCertificates } from "@/lib/seedData";
import { getCertificates } from "@/services/api";

export function CertificatesSection() {
  const [certificates, setCertificates] = useState(defaultCertificates);

  useEffect(() => {
    let active = true;

    async function loadCertificates() {
      try {
        const response = await getCertificates();
        if (!response.ok) return;
        const data = await response.json();
        if (active && Array.isArray(data) && data.length) setCertificates(data);
      } catch (error) {
        console.error("Could not load portfolio certificates:", error);
      }
    }

    loadCertificates();
    return () => { active = false; };
  }, []);

  return (
    <section className="portfolio-shell portfolio-section" id="certificates" aria-labelledby="portfolio-certificates">
      <div className="portfolio-section-heading">
        <p className="portfolio-tag">Verified Credentials</p>
        <h2 className="portfolio-section-title" id="portfolio-certificates">
          Certificates &amp; <span>training</span>
        </h2>
      </div>
      <ul className="portfolio-credentials">
        {certificates.map((certificate) => (
          <li key={certificate._id || certificate.fileUrl}>
            <a href={certificate.fileUrl} target="_blank" rel="noreferrer">
              <FileBadge size={22} aria-hidden="true" />
              <span>
                <strong>{certificate.title}</strong>
                <small>{certificate.issuer}</small>
              </span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
