"use client";

import { useEffect, useState } from "react";
import { defaultProfile, defaultProjects } from "@/lib/seedData";
import { getProfile, getProjects } from "@/services/api";

export function usePortfolioProfile() {
  const [profile, setProfile] = useState(defaultProfile);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const response = await getProfile();
        if (!response.ok) return;
        const data = await response.json();
        if (active && data) {
          setProfile({
            ...defaultProfile,
            ...data,
            socialLinks: { ...defaultProfile.socialLinks, ...data.socialLinks },
          });
        }
      } catch (error) {
        console.error("Could not load portfolio profile:", error);
      }
    }

    loadProfile();
    return () => { active = false; };
  }, []);

  return profile;
}

export function usePortfolioProjects(enabled = true) {
  const [projects, setProjects] = useState(defaultProjects);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const response = await getProjects();
        if (!response.ok) return;
        const data = await response.json();
        if (active && Array.isArray(data) && data.length) setProjects(data);
      } catch (error) {
        console.error("Could not load portfolio projects:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProjects();
    return () => { active = false; };
  }, [enabled]);

  return { projects, loading };
}
