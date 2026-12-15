const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function parseYearMonth(ym) {
  const [yearStr, monthStr] = ym.split("-");
  return { year: Number(yearStr), month: Number(monthStr) };
}

function getCurrentYearMonth(now = new Date()) {
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

export function formatMonthYear(ym) {
  if (!ym) return "Present";
  const { year, month } = parseYearMonth(ym);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

export function getInclusiveMonths(startYm, endYm = null, now = new Date()) {
  const start = parseYearMonth(startYm);
  const end = endYm ? parseYearMonth(endYm) : getCurrentYearMonth(now);
  return Math.max(1, (end.year - start.year) * 12 + (end.month - start.month) + 1);
}

export function formatDuration(startYm, endYm = null, now = new Date()) {
  const totalMonths = getInclusiveMonths(startYm, endYm, now);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

export function formatExperienceDateRange(label, startYm, endYm = null, now = new Date()) {
  const range = `${formatMonthYear(startYm)} – ${endYm ? formatMonthYear(endYm) : "Present"}`;
  const duration = formatDuration(startYm, endYm, now);
  return `${label} · ${range} (${duration})`;
}

export function getTotalExperienceLabel(earliestStartYm = "2023-04", now = new Date()) {
  const totalMonths = getInclusiveMonths(earliestStartYm, null, now);
  const years = Math.floor(totalMonths / 12);
  const remMonths = totalMonths % 12;
  if (years === 0) return `${totalMonths} mos`;
  return remMonths >= 6 ? `${years}.5+` : `${years}+`;
}

export const WORK_EXPERIENCE = [
  {
    id: "yuganta-tech",
    badge: "Current · Remote",
    role: "Full Stack Developer",
    company: "Yuganta Tech",
    companyNote: "(Digital Growth Agency)",
    url: "https://www.yugantatech.com/",
    location: "Australia (Remote)",
    start: "2026-08",
    end: null,
  },
  {
    id: "javtech-infosys",
    badge: "Current · Full-Time",
    role: "Full Stack Developer",
    company: "JavTech Infosys",
    url: "https://javtechinfosys.com/",
    location: "Lalitpur, Nepal",
    start: "2026-01",
    end: null,
  },
  {
    id: "anubhabi-tech",
    badge: "Internship",
    role: "MERN Stack Intern",
    company: "Anubhabi Technologies",
    url: "https://www.anubhabi.com/",
    location: "Kathmandu, Nepal",
    start: "2024-11",
    end: "2025-04",
  },
];
