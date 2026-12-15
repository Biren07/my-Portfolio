"use client";

import { useEffect, useState } from "react";
import { defaultSkills } from "@/lib/seedData";
import { getSkills } from "@/services/api";
import { TechnologyIcon } from "./TechnologyIcon";

const mainStack = [
  "react", "nextjs", "typescript", "nodejs", "nestjs", "express",
  "mongodb", "postgresql", "css", "git", "docker", "javascript"
];
const order = (skill) => (mainStack.includes(skill.icon) ? mainStack.indexOf(skill.icon) : mainStack.length);

export function SkillsSection() {
  const [skills, setSkills] = useState(defaultSkills);

  useEffect(() => {
    let active = true;

    async function loadSkills() {
      try {
        const response = await getSkills();
        if (!response.ok) return;
        const data = await response.json();
        if (active && Array.isArray(data) && data.length) setSkills(data);
      } catch (error) {
        console.error("Could not load portfolio skills:", error);
      }
    }

    loadSkills();
    return () => {
      active = false;
    };
  }, []);

  const orderedSkills = [...skills].sort((a, b) => order(a) - order(b));

  // Divide skills for 2 opposite-scrolling horizontal rows
  const midPoint = Math.ceil(orderedSkills.length / 2);
  const row1 = orderedSkills.slice(0, midPoint);
  const row2 = orderedSkills.slice(midPoint);

  // Repeat for continuous seamless infinite loop
  const loopRow1 = [...row1, ...row1, ...row1];
  const loopRow2 = [...row2, ...row2, ...row2];

  return (
    <section className="portfolio-section" id="skills" aria-labelledby="portfolio-skills">
      <p className="portfolio-tag">My skills</p>
      <h2 className="portfolio-section-title" id="portfolio-skills">
        Technologies <span>I work with</span>
      </h2>

      {/* Horizontal Infinite Scrolling Marquee (always on) */}
      <div
        className="portfolio-skills-marquee-wrapper"
        aria-label="Scrolling list of technologies"
        title="Hover to pause animation"
      >
        {/* Row 1: Scrolling Left */}
        <div className="portfolio-skills-marquee-row portfolio-skills-marquee-row-left">
          {loopRow1.map((skill, index) => (
            <div
              key={`r1-${skill._id || skill.name}-${index}`}
              className="portfolio-marquee-card"
            >
              <TechnologyIcon name={skill.name === "Tailwind CSS" ? "tailwind" : skill.icon} size={28} />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="portfolio-skills-marquee-row portfolio-skills-marquee-row-right">
          {loopRow2.map((skill, index) => (
            <div
              key={`r2-${skill._id || skill.name}-${index}`}
              className="portfolio-marquee-card"
            >
              <TechnologyIcon name={skill.name === "Tailwind CSS" ? "tailwind" : skill.icon} size={28} />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
