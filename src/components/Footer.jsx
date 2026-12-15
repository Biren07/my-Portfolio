import Link from "next/link";
import {
  ArrowRight, ArrowUp, Calendar, Facebook, Github, Linkedin, LockKeyhole, Mail,
} from "lucide-react";
import "./Footer.css";

const navigation = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/#skills", "Skills"],
  ["/experience", "Experience"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export function Footer({ profile }) {
  const { github, linkedin, facebook } = profile.socialLinks || {};
  const displayName = profile.name || "Birendra Singh Dhami";
  const socials = [
    [github, Github, "GitHub"],
    [linkedin, Linkedin, "LinkedIn"],
    [facebook, Facebook, "Facebook"],
  ];

  return (
    <footer className="portfolio-footer" id="footer">
      <div className="portfolio-shell">
        <div className="footer-grid">
          <div className="footer-identity">
            <Link className="footer-brand" href="/">
              <span className="footer-mark" aria-hidden="true"><span>B</span>D</span>
              <span>{displayName}</span>
            </Link>
            <p>Full-stack developer based in Nepal. I build web apps and APIs with React, Next.js, and Node.js.</p>
            <span className="footer-status">Open to remote roles &amp; contracts</span>
          </div>

          <div className="footer-nav-col">
            <h2 className="footer-heading">Navigation</h2>
            <nav aria-label="Footer navigation">
              <ul className="footer-navigation">
                {navigation.map(([href, label]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-connect">
            <h2 className="footer-heading">Get in touch</h2>
            <ul className="footer-contact">
              {profile.email && (
                <li><a href={"mailto:" + profile.email}><Mail size={16} aria-hidden="true" /> <span>{profile.email}</span></a></li>
              )}
              {profile.calendlyUrl && (
                <li><a href={profile.calendlyUrl} target="_blank" rel="noreferrer"><Calendar size={16} aria-hidden="true" /> Schedule a call</a></li>
              )}
            </ul>
            <div className="footer-connect-actions">
              <ul className="footer-socials" aria-label="Social profiles">
                {socials.filter(([href]) => href).map(([href, Icon, label]) => (
                  <li key={label}>
                    <a className="footer-icon" href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <Link className="footer-cta" href="/contact#contact">
                Let&apos;s talk <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {displayName}. All rights reserved.</p>
          <div className="footer-utilities">
            <Link className="footer-admin" href="/login" title="Admin console">
              <LockKeyhole size={14} aria-hidden="true" /> Admin
            </Link>
            <a className="footer-back-to-top" href="#">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
