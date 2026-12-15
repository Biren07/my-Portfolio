import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Code2,
  GitBranch,
  Layers,
  Wifi,
  Zap,
} from "lucide-react";

const workflowSteps = [
  {
    icon: Code2,
    color: "blue",
    badge: "Async-first",
    title: "Async Updates & Loom Demos",
    description: "Daily Slack or Discord updates and short Loom walkthroughs let your team review pull requests and demos on its own schedule.",
    detail: "Daily written updates",
  },
  {
    icon: GitBranch,
    color: "purple",
    badge: "Git workflow",
    title: "Clean Git & Predictable Sprints",
    description: "I keep pull requests small, write descriptive commits, and run TypeScript checks so changes are easier to review and ship.",
    detail: "Focused pull requests",
  },
  {
    icon: Clock,
    color: "green",
    badge: "US / EU / AU",
    title: "4–6 Hours of Timezone Overlap",
    description: "I adjust my schedule for teams in the US, Europe, and Australia, with shared hours for pairing, standups, and reviews.",
    detail: "Flexible scheduling",
  },
  {
    icon: Layers,
    color: "amber",
    badge: "Global billing",
    title: "Simple Contracting & Invoicing",
    description: "I work with full-time and contract teams, with payment options through Wise, Payoneer, Deel, Upwork, or bank transfer.",
    detail: "Multiple payment options",
  },
];

export function RemoteWorkflowSection() {
  return (
    <section className="workflow" id="workflow" aria-labelledby="workflow-heading">
      <div className="workflow-map" aria-hidden="true" />
      <div className="portfolio-shell">
        <div className="workflow-heading">
          <p className="portfolio-tag">Work Philosophy</p>
          <h2 className="portfolio-section-title" id="workflow-heading">
            How I Work With <span>Global Teams</span>
          </h2>
          <p className="portfolio-section-intro">
            Clear updates, clean code, and shared working hours help distributed teams collaborate from day one.
          </p>
        </div>

        <ul className="workflow-grid" aria-label="How I collaborate">
          {workflowSteps.map(({ icon: Icon, color, badge, title, description, detail }) => (
            <li key={title} className={`workflow-card workflow-card-${color}`}>
              <div className="workflow-card-top">
                <span className="workflow-icon">
                  <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="workflow-badge">{badge}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="workflow-card-detail">
                <span><Check size={12} strokeWidth={3} aria-hidden="true" /></span>
                {detail}
              </div>
            </li>
          ))}
        </ul>

        <div className="workflow-banner">
          <span className="workflow-banner-icon">
            <Wifi size={22} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <div className="workflow-banner-copy">
            <h3>Reliable Remote Work Setup</h3>
            <p>Dual fiber internet connections and dedicated power backup in Lalitpur, Nepal.</p>
          </div>
          <Link href="/contact" className="workflow-cta">
            <Zap size={15} aria-hidden="true" /> Let&apos;s talk <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
