"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Home,
  User,
  FolderGit2,
  Briefcase,
  BookOpen,
  Mail,
  Copy,
  Calendar,
  MessageCircle,
  Download,
  Github,
  Linkedin,
  X,
} from "lucide-react";
import { usePortfolioProjects } from "@/hooks/use-portfolio";
import { projectHref } from "@/lib/portfolioProjects";

export function CommandPalette({ profile, open, setOpen }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const dialog = useRef(null);
  const selectedResult = useRef(null);
  const { projects } = usePortfolioProjects(open);
  const inputRef = useRef(null);

  // Global Ctrl+K / Cmd+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setOpen]);

  useEffect(() => {
    const element = dialog.current;
    if (open) {
      element.showModal();
      inputRef.current?.focus();
    } else {
      element.close();
      setQuery("");
      setSelectedIndex(0);
      setFeedback("");
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [projects]);

  useEffect(() => {
    if (open && document.activeElement === inputRef.current) {
      selectedResult.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [open, selectedIndex]);

  const email = profile?.email || "dhamib610@gmail.com";
  const calendlyUrl = profile?.calendlyUrl;
  const whatsappNumber = profile?.whatsapp || profile?.phone;
  const resumeUrl = profile?.resume || "/Birendra_Singh_Dhami_Resume_Company.pdf";

  const allItems = [
    // Navigation
    { id: "nav-home", label: "Home", category: "Navigation", icon: Home, action: () => router.push("/") },
    { id: "nav-about", label: "About Me & Bio", category: "Navigation", icon: User, action: () => router.push("/about") },
    { id: "nav-projects", label: "Projects Directory", category: "Navigation", icon: FolderGit2, action: () => router.push("/projects") },
    { id: "nav-exp", label: "Experience & Certifications", category: "Navigation", icon: Briefcase, action: () => router.push("/experience") },
    { id: "nav-blog", label: "Blog & Technical Articles", category: "Navigation", icon: BookOpen, action: () => router.push("/blog") },
    { id: "nav-contact", label: "Contact & Hire", category: "Navigation", icon: Mail, action: () => router.push("/contact") },

    // Quick Actions
    {
      id: "act-copy-email",
      label: "Copy email (" + email + ")",
      category: "Quick Actions",
      icon: Copy,
      action: async () => {
        try {
          await navigator.clipboard.writeText(email);
          setFeedback("Email copied.");
        } catch {
          setFeedback("Could not copy the email address: " + email);
        }
      },
    },
    {
      id: "act-call",
      label: calendlyUrl ? "Book a call" : "Contact me",
      category: "Quick Actions",
      icon: Calendar,
      action: () => {
        if (calendlyUrl) window.open(calendlyUrl, "_blank", "noopener,noreferrer");
        else router.push("/contact");
      },
    },
    ...(whatsappNumber ? [{
      id: "act-whatsapp",
      label: "Chat on WhatsApp",
      category: "Quick Actions",
      icon: MessageCircle,
      action: () => {
        const clean = whatsappNumber.replace(/[^0-9+]/g, "").replace("+", "");
        window.open(`https://wa.me/${clean}`, "_blank", "noopener,noreferrer");
      },
    }] : []),
    {
      id: "act-resume",
      label: "Download Résumé / CV (PDF)",
      category: "Quick Actions",
      icon: Download,
      action: () => {
        window.open(resumeUrl, "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "act-github",
      label: "View GitHub profile",
      category: "Quick Actions",
      icon: Github,
      action: () => {
        window.open(profile?.socialLinks?.github || "https://github.com/Biren07", "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "act-linkedin",
      label: "Connect on LinkedIn",
      category: "Quick Actions",
      icon: Linkedin,
      action: () => {
        window.open(
          profile?.socialLinks?.linkedin || "https://www.linkedin.com/in/birendra-c-ingh-dhami-6264b7279",
          "_blank",
          "noopener,noreferrer"
        );
      },
    },

    // Projects
    ...projects.map((p) => ({
      id: projectHref(p),
      label: p.title,
      category: "Projects",
      icon: FolderGit2,
      sub: p.category,
      action: () => {
        router.push(projectHref(p));
      },
    })),
  ];

  const search = query.trim().toLowerCase();
  const filtered = search
    ? allItems.filter(
        (item) =>
          item.label.toLowerCase().includes(search) ||
          item.category.toLowerCase().includes(search) ||
          (item.sub && item.sub.toLowerCase().includes(search))
      )
    : allItems;

  const handleKeyDown = (e) => {
    if (e.target !== inputRef.current || !filtered.length || e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        runAction(filtered[selectedIndex]);
      }
    }
  };

  function runAction(item) {
    if (item.id !== "act-copy-email") setOpen(false);
    item.action();
  }

  return (
    <dialog
      ref={dialog}
      className="portfolio-palette max-w-xl max-h-[75dvh] bg-card text-foreground border border-border rounded-3xl shadow-2xl overflow-hidden"
      aria-label="Search and quick actions"
      onCancel={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false);
      }}
    >
      <div className="flex flex-col max-h-[75dvh]" onKeyDown={handleKeyDown}>
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border/80 bg-background/50">
          <Search className="w-5 h-5 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            aria-label="Search pages, projects, and commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, project, or page..."
            className="flex-1 bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 space-y-1 flex-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-muted-foreground">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  ref={isSelected ? selectedResult : undefined}
                  onClick={() => runAction(item)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs transition-all text-left cursor-pointer ${
                    isSelected
                      ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                      : "text-foreground hover:bg-muted/80"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-1.5 rounded-xl ${
                        isSelected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="truncate block">{item.label}</span>
                      {item.sub && (
                        <span
                          className={`text-[10px] ${
                            isSelected ? "text-white/80" : "text-muted-foreground"
                          }`}
                        >
                          {item.sub}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <p className="px-5 pb-2 text-sm text-muted-foreground empty:hidden" role="status">{feedback}</p>
      </div>
    </dialog>
  );
}
