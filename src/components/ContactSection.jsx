"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Calendar } from "lucide-react";
import { submitContact } from "@/services/api";

const engagements = [
  ["Full-Time Remote Role", "Full-Time Remote Role (40 hrs/week)"],
  ["Contract / Freelance Project", "Contract / Freelance Milestone"],
  ["Technical Consultation", "Technical Consultation & Architecture"],
  ["General Collaboration", "General Inquiry / Other"],
];

export function ContactSection({ profile, engagement }) {
  const [status, setStatus] = useState("idle");
  const [copyStatus, setCopyStatus] = useState("");
  const submitting = useRef(false);
  const { email, phone, location, socialLinks } = profile;
  const initialEngagement = engagements.find(([value]) => value === engagement)?.[0] || engagements[0][0];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus("Could not copy the email address.");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(
      Array.from(new FormData(form), ([name, value]) => [name, value.trim()])
    );

    if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.message.length < 8) {
      setStatus("invalid");
      return;
    }

    submitting.current = true;
    setStatus("sending");

    try {
      const payload = {
        ...data,
        subject: data.subject
          ? `[${data.engagementType || "Inquiry"}] ${data.subject}`
          : `[${data.engagementType || "Role Inquiry"}] from ${data.name}`,
      };
      const response = await submitContact(payload);
      if (!response.ok) throw new Error("Contact submission failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  const statusMessages = {
    sent: "Thanks for reaching out. Your message was received.",
    invalid: "Enter your name, a valid email address, and a message of at least 8 characters.",
    error: "Your message could not be sent. Please try again or email me directly.",
  };

  return (
    <section id="contact" className="portfolio-contact" aria-labelledby="portfolio-contact-title">
      <div className="portfolio-shell portfolio-contact-grid">
        <div>
          <p className="portfolio-tag">Get in touch</p>
          <h2 className="portfolio-section-title" id="portfolio-contact-title">Let’s work <span>together</span></h2>
          <p className="portfolio-section-intro">Have an open remote role, a project in mind, or want to collaborate? I’d like to hear from you.</p>

          <div className="contact-status-pills">
            <span className="contact-status-pill contact-status-pill-green">
              <span className="contact-status-dot" aria-hidden="true" />
              Response Time &lt; 2 Hours
            </span>
            <span className="contact-status-pill contact-status-pill-blue">
              Available for Interviews This Week
            </span>
          </div>
          <ul className="portfolio-contact-methods">
            {profile.calendlyUrl && (
              <li>
                <span className="portfolio-tile-icon"><Calendar size={20} aria-hidden="true" /></span>
                <span><strong>Discovery Call</strong><a href={profile.calendlyUrl} target="_blank" rel="noreferrer">Schedule 15-min Call</a></span>
              </li>
            )}
            {email && <li>
              <span className="portfolio-tile-icon"><Mail size={20} aria-hidden="true" /></span>
              <span><strong>Email</strong><a href={`mailto:${email}`}>{email}</a></span>
              <button type="button" className="portfolio-icon" onClick={copyEmail} aria-label="Copy email address">
                {copyStatus === "Email copied." ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              </button>
            </li>}
            {(profile.whatsapp || phone) && <li>
              <span className="portfolio-tile-icon"><Phone size={20} aria-hidden="true" /></span>
              <span><strong>WhatsApp / Phone</strong><a href={profile.whatsapp ? `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, "")}` : `tel:${phone}`} target="_blank" rel="noreferrer">{profile.whatsapp || phone}</a></span>
            </li>}
            {location && <li>
              <span className="portfolio-tile-icon"><MapPin size={20} aria-hidden="true" /></span>
              <span><strong>Location &amp; Timezone</strong><span>{location} {profile.timezone ? `(${profile.timezone})` : ""}</span></span>
            </li>}
          </ul>
          <p className="portfolio-copy-status" role="status">{copyStatus}</p>
          <div className="portfolio-contact-socials">
            {socialLinks?.github && <a className="portfolio-icon" href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} aria-hidden="true" /></a>}
            {socialLinks?.linkedin && <a className="portfolio-icon" href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} aria-hidden="true" /></a>}
          </div>
        </div>
        <form className="portfolio-form" onSubmit={handleSubmit} aria-busy={status === "sending"}>
          <fieldset disabled={status === "sending"}>
            <div className="portfolio-form-row">
              <label>Your name<input name="name" maxLength={100} autoComplete="name" placeholder="Enter your name" required /></label>
              <label>Your email<input type="email" name="email" maxLength={254} autoComplete="email" placeholder="Enter your email" required /></label>
            </div>
            <label>
              Role / Engagement Type
              <select key={initialEngagement} name="engagementType" defaultValue={initialEngagement}>
                {engagements.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label>Subject<input name="subject" maxLength={150} placeholder="e.g. Senior MERN / Full Stack Developer opening" /></label>
            <label>Message<textarea name="message" rows={4} minLength={8} maxLength={5000} placeholder="Tell me about your project" required /></label>
            <button type="submit" className="portfolio-button">
              {status === "sending" ? "Sending…" : "Send message"}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </fieldset>
          <p className="portfolio-form-status" role="status">{statusMessages[status]}</p>
        </form>
      </div>
    </section>
  );
}
