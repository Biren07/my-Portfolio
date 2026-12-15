import { Code2 } from "lucide-react";
import {
  SiCss3, SiDocker, SiExpress, SiFirebase, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiMongodb, SiNestjs, SiNextdotjs, SiNodedotjs, SiOpenjdk, SiPostgresql, SiPython,
  SiReact, SiTailwindcss, SiTypescript,
} from "react-icons/si";

const technologies = {
  css: [SiCss3, "#2373c7"],
  docker: [SiDocker, "#188bdf"],
  express: [SiExpress],
  firebase: [SiFirebase, "#d68200"],
  git: [SiGit, "#ee543e"],
  github: [SiGithub],
  html: [SiHtml5, "#e34f26"],
  java: [SiOpenjdk],
  javascript: [SiJavascript, "#b98a00"],
  mongodb: [SiMongodb, "#198749"],
  nestjs: [SiNestjs, "#e52752"],
  nextjs: [SiNextdotjs],
  nodejs: [SiNodedotjs, "#428126"],
  postgresql: [SiPostgresql, "#336791"],
  python: [SiPython, "#3670a0"],
  react: [SiReact, "#008db1"],
  tailwind: [SiTailwindcss, "#0e8ba7"],
  typescript: [SiTypescript, "#3178c6"],
};

export function TechnologyIcon({ name, size = 30 }) {
  const [Icon, color] = technologies[name] || [Code2];
  return <Icon size={size} color={color} aria-hidden="true" focusable="false" />;
}
