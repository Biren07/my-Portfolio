"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { defaultTestimonials } from "@/lib/seedData";
import { getTestimonials } from "@/services/api";

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState(defaultTestimonials);

  useEffect(() => {
    let isMounted = true;
    async function loadTestimonials() {
      try {
        const res = await getTestimonials();
        if (res.ok) {
          const data = await res.json();
          if (isMounted && Array.isArray(data) && data.length > 0) {
            setTestimonials(data);
          }
        }
      } catch (err) {
        // Fallback to default testimonials
      }
    }
    loadTestimonials();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="portfolio-section" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="portfolio-shell">
        <div className="mb-10 text-center sm:text-left">
          <p className="portfolio-tag" style={{ margin: "0 0 0.5rem 0" }}>
            Social Proof
          </p>
          <h2 id="testimonials-heading" className="portfolio-section-title">
            What Teams &amp; Clients Say
          </h2>
          <p className="portfolio-section-lead max-w-2xl">
            Feedback from engineering managers, clients, and collaborators on delivery speed, code quality,
            and remote work dependability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={item._id || index}
              className="p-6 sm:p-7 rounded-3xl bg-card border border-border/80 flex flex-col justify-between hover:border-primary/50 transition-all shadow-2xs group relative"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote className="text-xs sm:text-sm text-foreground/90 leading-relaxed italic mb-6">
                  &ldquo;{item.content}&rdquo;
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-border/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase shrink-0 border border-primary/20">
                  {item.name ? item.name.slice(0, 2) : "CL"}
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-foreground truncate">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {item.role}
                    {item.company ? ` • ${item.company}` : ""}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
