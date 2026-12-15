"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import {
  LayoutDashboard,
  FolderGit2,
  Award,
  Wrench,
  Mail,
  User,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Github,
  Loader2,
  Upload,
  Sparkles,
  MessageSquare,
  Check,
  X,
  FileText,
  ArrowLeft,
  RefreshCw,
  LogOut,
  CheckCircle2,
  Search,
  Globe,
  Menu,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getProfile,
  updateProfile,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  getCertificates,
  createCertificate,
  updateCertificate,
  deleteCertificate,
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  getContacts,
  updateContactStatus,
  deleteContact,
  uploadFile,
  changePassword,
  getSEO,
  updateSEO,
} from "@/services/api";

const TAB_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "blogs", label: "Blogs", icon: BookOpen },
  { id: "profile", label: "Profile", icon: User },
  { id: "seo", label: "SEO Settings", icon: Globe },
  { id: "messages", label: "Messages", icon: Mail },
];

export default function AdminPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Data states
  const [profile, setProfile] = useState({
    name: "",
    title: "",
    headline: "",
    bio: "",
    company: "",
    location: "",
    email: "",
    phone: "",
    roles: [],
    stats: { yearsExperience: "2+", shippedProjects: "6+", location: "Lalitpur, Nepal" },
    socialLinks: { github: "", linkedin: "", facebook: "", email: "" },
    profileImage: "",
    resume: "",
  });
  const [rolesInput, setRolesInput] = useState("");
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [messages, setMessages] = useState([]);

  // SEO states
  const [selectedSEOPage, setSelectedSEOPage] = useState("home");
  const [loadingSEOPage, setLoadingSEOPage] = useState(false);
  const [seo, setSeo] = useState({
    page: "home",
    title: "",
    description: "",
    keywords: [],
    canonicalUrl: "",
    ogImage: "",
    ogTitle: "",
    ogDescription: "",
    robots: "index, follow",
  });
  const [seoKeywordsInput, setSeoKeywordsInput] = useState("");
  const [isSavingSEO, setIsSavingSEO] = useState(false);

  // Project Modals
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    category: "Ecommerce",
    role: "Full Stack Engineer",
    problem: "",
    solution: "",
    metricsStr: "",
    description: "",
    image: "",
    tags: "",
    highlights: "",
    demoUrl: "",
    githubUrl: "",
    accentColor: "from-amber-500 via-yellow-500 to-amber-600",
    featured: false,
  });
  const [projectSearch, setProjectSearch] = useState("");
  const [projectCategoryFilter, setProjectCategoryFilter] = useState("all");

  // Skill Modals
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [skillForm, setSkillForm] = useState({
    name: "",
    category: "frontend",
    icon: "react",
    role: "Production Grade",
    badge: "Active Use",
  });

  // Certificate Modals
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [certForm, setCertForm] = useState({
    title: "",
    issuer: "",
    category: "Full Stack / MERN",
    fileUrl: "",
    description: "",
    skills: "",
    date: "Verified Credential",
  });

  // Blog Modals
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: "",
    slug: "",
    summary: "",
    content: "",
    coverImage: "/projects/gold.png",
    category: "Next.js & React",
    tags: "",
    readTime: "5 min read",
    author: "Birendra Singh Dhami",
    featured: true,
  });

  // Message View Modal
  const [activeMessage, setActiveMessage] = useState(null);

  // Submitting States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingField, setUploadingField] = useState(null);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isChangingPass, setIsChangingPass] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      return toast({ title: "Both password fields are required", variant: "destructive" });
    }
    if (newPassword.length < 6) {
      return toast({ title: "New password must be at least 6 characters", variant: "destructive" });
    }
    setIsChangingPass(true);
    try {
      const res = await changePassword(currentPassword, newPassword, token);
      const data = await res.json();
      if (res.ok) {
        toast({ title: data.message || "Password updated! 🔒", variant: "success" });
        setCurrentPassword("");
        setNewPassword("");
      } else {
        toast({ title: data.message || "Failed to update password", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error changing password", variant: "destructive" });
    } finally {
      setIsChangingPass(false);
    }
  };

  // Check auth & load data
  useEffect(() => {
    const savedToken = localStorage.getItem("adminToken");
    if (!savedToken) {
      router.push("/login");
    } else {
      setToken(savedToken);
      fetchDashboardData(savedToken);
    }
  }, [router]);

  const fetchDashboardData = async (jwtToken) => {
    setIsLoading(true);
    const authToken = jwtToken || token;
    try {
      const [profRes, projRes, skillsRes, certsRes, blogsRes, msgsRes, seoRes] = await Promise.all([
        getProfile(),
        getProjects(),
        getSkills(),
        getCertificates(),
        getBlogs(),
        getContacts(authToken),
        getSEO(),
      ]);

      if (profRes.ok) {
        const profData = await profRes.json();
        setProfile(profData);
        setRolesInput(Array.isArray(profData.roles) ? profData.roles.join(", ") : "");
      }

      if (projRes.ok) {
        const projData = await projRes.json();
        setProjects(projData);
      }

      if (skillsRes.ok) {
        const skillsData = await skillsRes.json();
        setSkills(skillsData);
      }

      if (certsRes.ok) {
        const certsData = await certsRes.json();
        setCertificates(certsData);
      }

      if (blogsRes && blogsRes.ok) {
        const blogsData = await blogsRes.json();
        if (Array.isArray(blogsData)) setBlogs(blogsData);
      }

      if (msgsRes.ok) {
        const msgsData = await msgsRes.json();
        setMessages(msgsData);
      }

      if (seoRes && seoRes.ok) {
        const seoData = await seoRes.json();
        setSeo(seoData);
        setSeoKeywordsInput(Array.isArray(seoData.keywords) ? seoData.keywords.join(", ") : "");
      }
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      toast({
        title: "Could not load all data",
        description: "Operating with cached/fallback data.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUsername");
    toast({ title: "Logged out successfully" });
    router.push("/login");
  };

  // Generic File Uploader Handler
  const handleFileUpload = async (e, onUploadedUrl, fieldKey) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(fieldKey);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await uploadFile(formData, token);
      const data = await res.json();

      if (res.ok && data.url) {
        onUploadedUrl(data.url);
        toast({ title: "File uploaded successfully! 📁", variant: "success" });
      } else {
        toast({ title: data.message || "Upload failed", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Upload error", variant: "destructive" });
    } finally {
      setUploadingField(null);
    }
  };

  // -------------------------------------------------------------
  // PROFILE HANDLERS
  // -------------------------------------------------------------
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const updatedData = {
        ...profile,
        roles: rolesInput
          .split(",")
          .map((r) => r.trim())
          .filter(Boolean),
      };

      const res = await updateProfile(updatedData, token);
      const data = await res.json();
      if (res.ok) {
        setProfile(data.user || updatedData);
        toast({
          title: "Profile updated! ✨",
          description: "All changes are live on the portfolio.",
          variant: "success",
        });
      } else {
        toast({ title: data.message || "Failed to update profile", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Server error updating profile", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  // -------------------------------------------------------------
  // SEO HANDLERS
  // -------------------------------------------------------------
  const switchSEOPage = async (pageKey) => {
    setSelectedSEOPage(pageKey);
    setLoadingSEOPage(true);
    try {
      const res = await getSEO(pageKey);
      if (res.ok) {
        const data = await res.json();
        setSeo(data);
        setSeoKeywordsInput(Array.isArray(data.keywords) ? data.keywords.join(", ") : "");
      }
    } catch (err) {
      console.error("Error switching SEO page:", err);
    } finally {
      setLoadingSEOPage(false);
    }
  };

  const handleSaveSEO = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setIsSavingSEO(true);
    try {
      const payload = {
        ...seo,
        page: selectedSEOPage,
        keywords: seoKeywordsInput
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      };

      const res = await updateSEO(payload, token);
      const data = await res.json();
      if (res.ok) {
        setSeo(data.seo || payload);
        toast({
          title: `SEO for '${selectedSEOPage}' page updated! 🌐`,
          description: "Search engines and social link previews will reflect these changes.",
          variant: "success",
        });
      } else {
        toast({ title: data.message || "Failed to update SEO", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Server error saving SEO", variant: "destructive" });
    } finally {
      setIsSavingSEO(false);
    }
  };

  // -------------------------------------------------------------
  // PROJECT HANDLERS
  // -------------------------------------------------------------
  const openNewProjectModal = () => {
    setEditingProject(null);
    setProjectForm({
      title: "",
      category: "Ecommerce",
      role: "Full Stack Engineer",
      problem: "",
      solution: "",
      metricsStr: "Page Load: 850ms, Lighthouse: 98/100",
      description: "",
      image: "/projects/gold.png",
      tags: "React, Next.js, Tailwind, MongoDB",
      highlights: "Role-Based Access Control, Responsive Design, REST APIs",
      demoUrl: "",
      githubUrl: "",
      accentColor: "from-amber-500 via-yellow-500 to-amber-600",
      featured: false,
    });
    setProjectModalOpen(true);
  };

  const openEditProjectModal = (proj) => {
    setEditingProject(proj);
    const metricsFormatted = Array.isArray(proj.metrics)
      ? proj.metrics.map((m) => `${m.label}: ${m.value}`).join(", ")
      : "";

    setProjectForm({
      title: proj.title || "",
      category: proj.category || "Ecommerce",
      role: proj.role || "Full Stack Engineer",
      problem: proj.problem || "",
      solution: proj.solution || "",
      metricsStr: metricsFormatted,
      description: proj.description || "",
      image: proj.image || "",
      tags: Array.isArray(proj.tags) ? proj.tags.join(", ") : proj.tags || "",
      highlights: Array.isArray(proj.highlights)
        ? proj.highlights.join(", ")
        : proj.highlights || "",
      demoUrl: proj.demoUrl || "",
      githubUrl: proj.githubUrl || "",
      accentColor: proj.accentColor || "from-amber-500 via-yellow-500 to-amber-600",
      featured: !!proj.featured,
    });
    setProjectModalOpen(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) {
      return toast({ title: "Title is required", variant: "destructive" });
    }

    setIsSubmitting(true);
    try {
      const parsedMetrics = (projectForm.metricsStr || "")
        .split(",")
        .map((pair) => {
          const parts = pair.split(":");
          if (parts.length >= 2) {
            return { label: parts[0].trim(), value: parts.slice(1).join(":").trim() };
          }
          return null;
        })
        .filter(Boolean);

      const payload = {
        ...projectForm,
        metrics: parsedMetrics,
        tags: projectForm.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        highlights: typeof projectForm.highlights === "string"
          ? projectForm.highlights
              .split(/[,\n]/)
              .map((h) => h.trim())
              .filter(Boolean)
          : projectForm.highlights || [],
      };

      let res;
      if (editingProject && editingProject._id) {
        res = await updateProject(editingProject._id, payload, token);
      } else {
        res = await createProject(payload, token);
      }

      if (res.ok) {
        toast({
          title: editingProject ? "Project updated! 🚀" : "Project created! 🚀",
          variant: "success",
        });
        setProjectModalOpen(false);
        fetchDashboardData();
      } else {
        const err = await res.json();
        toast({ title: err.message || "Failed to save project", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error saving project", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await deleteProject(id, token);
      if (res.ok) {
        toast({ title: "Project deleted", variant: "success" });
        setProjects((prev) => prev.filter((p) => p._id !== id && p.id !== id));
      } else {
        toast({ title: "Failed to delete project", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error deleting project", variant: "destructive" });
    }
  };

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        p.title?.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.description?.toLowerCase().includes(projectSearch.toLowerCase());
      const matchesCat =
        projectCategoryFilter === "all" || p.category === projectCategoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [projects, projectSearch, projectCategoryFilter]);

  // -------------------------------------------------------------
  // SKILL HANDLERS
  // -------------------------------------------------------------
  const openNewSkillModal = () => {
    setEditingSkill(null);
    setSkillForm({
      name: "",
      category: "frontend",
      icon: "react",
      role: "Framework",
      badge: "Production Grade",
    });
    setSkillModalOpen(true);
  };

  const openEditSkillModal = (sk) => {
    setEditingSkill(sk);
    setSkillForm({
      name: sk.name || "",
      category: sk.category || "frontend",
      icon: sk.icon || "react",
      role: sk.role || "",
      badge: sk.badge || "",
    });
    setSkillModalOpen(true);
  };

  const handleSaveSkill = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let res;
      if (editingSkill && editingSkill._id) {
        res = await updateSkill(editingSkill._id, skillForm, token);
      } else {
        res = await createSkill(skillForm, token);
      }

      if (res.ok) {
        toast({ title: editingSkill ? "Skill updated! ⚡" : "Skill added! ⚡", variant: "success" });
        setSkillModalOpen(false);
        fetchDashboardData();
      } else {
        const err = await res.json();
        toast({ title: err.message || "Failed to save skill", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error saving skill", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSkill = async (id) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;
    try {
      const res = await deleteSkill(id, token);
      if (res.ok) {
        toast({ title: "Skill deleted" });
        setSkills((prev) => prev.filter((s) => s._id !== id));
      }
    } catch (err) {
      toast({ title: "Error deleting skill", variant: "destructive" });
    }
  };

  // -------------------------------------------------------------
  // CERTIFICATE HANDLERS
  // -------------------------------------------------------------
  const openNewCertModal = () => {
    setEditingCert(null);
    setCertForm({
      title: "",
      issuer: "",
      category: "Full Stack / MERN",
      fileUrl: "",
      description: "",
      skills: "React, Node.js, MongoDB",
      date: "Verified Credential",
    });
    setCertModalOpen(true);
  };

  const openEditCertModal = (cert) => {
    setEditingCert(cert);
    setCertForm({
      title: cert.title || "",
      issuer: cert.issuer || "",
      category: cert.category || "Full Stack / MERN",
      fileUrl: cert.fileUrl || "",
      description: cert.description || "",
      skills: Array.isArray(cert.skills) ? cert.skills.join(", ") : cert.skills || "",
      date: cert.date || "Verified Credential",
    });
    setCertModalOpen(true);
  };

  const handleSaveCert = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        ...certForm,
        skills: certForm.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      let res;
      if (editingCert && editingCert._id) {
        res = await updateCertificate(editingCert._id, payload, token);
      } else {
        res = await createCertificate(payload, token);
      }

      if (res.ok) {
        toast({ title: editingCert ? "Certificate updated! 🏆" : "Certificate added! 🏆", variant: "success" });
        setCertModalOpen(false);
        fetchDashboardData();
      } else {
        const err = await res.json();
        toast({ title: err.message || "Failed to save certificate", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error saving certificate", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCert = async (id) => {
    if (!confirm("Are you sure you want to delete this certificate?")) return;
    try {
      const res = await deleteCertificate(id, token);
      if (res.ok) {
        toast({ title: "Certificate deleted" });
        setCertificates((prev) => prev.filter((c) => c._id !== id));
      }
    } catch (err) {
      toast({ title: "Error deleting certificate", variant: "destructive" });
    }
  };

  // -------------------------------------------------------------
  // BLOG HANDLERS
  // -------------------------------------------------------------
  const openNewBlogModal = () => {
    setEditingBlog(null);
    setBlogForm({
      title: "",
      slug: "",
      summary: "",
      content: "",
      coverImage: "/projects/gold.png",
      category: "Next.js & React",
      tags: "Next.js 14, React, Performance",
      readTime: "5 min read",
      author: profile.name || "Birendra Singh Dhami",
      featured: true,
    });
    setBlogModalOpen(true);
  };

  const openEditBlogModal = (b) => {
    setEditingBlog(b);
    setBlogForm({
      title: b.title || "",
      slug: b.slug || "",
      summary: b.summary || "",
      content: b.content || "",
      coverImage: b.coverImage || "/projects/gold.png",
      category: b.category || "Next.js & React",
      tags: Array.isArray(b.tags) ? b.tags.join(", ") : (b.tags || ""),
      readTime: b.readTime || "5 min read",
      author: b.author || profile.name || "Birendra Singh Dhami",
      featured: b.featured !== undefined ? b.featured : true,
    });
    setBlogModalOpen(true);
  };

  const handleSaveBlog = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const tagsArray = blogForm.tags
        ? blogForm.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [];
      const autoSlug = blogForm.slug
        ? blogForm.slug.trim()
        : blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

      const payload = {
        ...blogForm,
        slug: autoSlug,
        tags: tagsArray,
      };

      let res;
      if (editingBlog && editingBlog.slug) {
        res = await updateBlog(editingBlog.slug, payload, token);
      } else {
        res = await createBlog(payload, token);
      }

      if (res.ok) {
        toast({
          title: editingBlog ? "Article updated! 📝" : "Article published! 📝",
          variant: "success",
        });
        setBlogModalOpen(false);
        fetchDashboardData();
      } else {
        const err = await res.json();
        toast({ title: err.message || "Failed to save blog post", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error saving blog post", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteBlog = async (slug) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await deleteBlog(slug, token);
      if (res.ok) {
        toast({ title: "Article deleted" });
        setBlogs((prev) => prev.filter((b) => b.slug !== slug));
      } else {
        toast({ title: "Failed to delete article", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error deleting article", variant: "destructive" });
    }
  };

  // -------------------------------------------------------------
  // MESSAGE HANDLERS
  // -------------------------------------------------------------
  const handleToggleMessageRead = async (msg) => {
    try {
      const res = await updateContactStatus(msg._id, !msg.read, token);
      if (res.ok) {
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? { ...m, read: !m.read } : m))
        );
        if (activeMessage && activeMessage._id === msg._id) {
          setActiveMessage((prev) => ({ ...prev, read: !prev.read }));
        }
      }
    } catch (err) {
      toast({ title: "Could not update status", variant: "destructive" });
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await deleteContact(id, token);
      if (res.ok) {
        toast({ title: "Message deleted" });
        setMessages((prev) => prev.filter((m) => m._id !== id));
        if (activeMessage && activeMessage._id === id) setActiveMessage(null);
      }
    } catch (err) {
      toast({ title: "Error deleting message", variant: "destructive" });
    }
  };

  const unreadMessagesCount = useMemo(
    () => messages.filter((m) => !m.read).length,
    [messages]
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={cn(
          "fixed md:sticky top-0 left-0 z-50 h-screen w-64 lg:w-72 bg-card border-r border-border flex flex-col justify-between transition-transform duration-300 md:translate-x-0 shrink-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-5 flex-1 overflow-y-auto space-y-6">
          {/* Brand & Mobile Close */}
          <div className="flex items-center justify-between pb-4 border-b border-border/60">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                BD
              </div>
              <div>
                <h1 className="text-sm font-semibold leading-tight">Admin Dashboard</h1>
                <p className="text-[11px] text-muted-foreground">Portfolio Manager</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="space-y-1">
            <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground px-3 mb-2">
              Management
            </p>
            {TAB_ITEMS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.id === "messages" && unreadMessagesCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                      {unreadMessagesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom User Info & Sign Out */}
        <div className="p-4 border-t border-border/60 bg-muted/20 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden bg-muted border border-border shrink-0">
              <img
                src={profile.profileImage || "/profile.jpeg"}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="truncate flex-1">
              <p className="text-xs font-bold truncate">{profile.name || "Birendra Dhami"}</p>
              <p className="text-[10px] text-muted-foreground truncate">{profile.email || "dhamib610@gmail.com"}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-all cursor-pointer border border-destructive/20"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Right Column: Top Bar + Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border/60 px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted border border-border md:hidden cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-sm sm:text-base font-semibold capitalize">
                {TAB_ITEMS.find((t) => t.id === activeTab)?.label || "Dashboard"}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => fetchDashboardData()}
              disabled={isLoading}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted border border-border/40 transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
            </button>
            <a
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-foreground bg-muted hover:bg-muted/80 border border-border transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
              <span className="hidden sm:inline">Live Portfolio</span>
            </a>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
        {isLoading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Loading dashboard...</p>
          </div>
        ) : (
          <>
            {/* ------------------------------------------------------------- */}
            {/* TAB: OVERVIEW */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Metric Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("projects")}
                    className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 text-left transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-muted-foreground">Projects</p>
                    <p className="text-2xl font-bold mt-1">{projects.length}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("skills")}
                    className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 text-left transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-muted-foreground">Skills</p>
                    <p className="text-2xl font-bold mt-1">{skills.length}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("certificates")}
                    className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 text-left transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-muted-foreground">Certificates</p>
                    <p className="text-2xl font-bold mt-1">{certificates.length}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("blogs")}
                    className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 text-left transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-muted-foreground">Blogs</p>
                    <p className="text-2xl font-bold mt-1">{blogs.length}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("messages")}
                    className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 text-left transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-muted-foreground">Messages</p>
                    <p className="text-2xl font-bold mt-1 flex items-center gap-2">
                      {messages.length}
                      {unreadMessagesCount > 0 && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500">
                          {unreadMessagesCount} new
                        </span>
                      )}
                    </p>
                  </button>
                </div>

                {/* Quick Profile Summary & Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left: Profile Card */}
                  <div className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold text-primary uppercase">
                          Your Profile
                        </span>
                        <button
                          onClick={() => setActiveTab("profile")}
                          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit Profile
                        </button>
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-border shrink-0 bg-muted">
                          <img
                            src={profile.profileImage || "/profile.jpeg"}
                            alt={profile.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold">{profile.name}</h2>
                          <p className="text-sm text-primary font-medium">{profile.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {profile.company} • {profile.location}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {profile.bio}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border/50 flex flex-wrap gap-2">
                      <button
                        onClick={openNewProjectModal}
                        className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-1.5 hover:bg-primary/90 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Project
                      </button>
                      <button
                        onClick={openNewSkillModal}
                        className="px-4 py-2 rounded-xl bg-muted text-foreground text-xs font-medium flex items-center gap-1.5 hover:bg-muted/80 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Skill
                      </button>
                      <button
                        onClick={openNewCertModal}
                        className="px-4 py-2 rounded-xl bg-muted text-foreground text-xs font-medium flex items-center gap-1.5 hover:bg-muted/80 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Certificate
                      </button>
                      <button
                        onClick={openNewBlogModal}
                        className="px-4 py-2 rounded-xl bg-muted text-foreground text-xs font-medium flex items-center gap-1.5 hover:bg-muted/80 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Blog
                      </button>
                    </div>
                  </div>

                  {/* Right: Recent Messages */}
                  <div className="p-6 rounded-2xl bg-card border border-border flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold text-muted-foreground uppercase">
                          Recent Messages
                        </span>
                        <button
                          onClick={() => setActiveTab("messages")}
                          className="text-xs text-primary hover:underline cursor-pointer"
                        >
                          View all
                        </button>
                      </div>

                      {messages.length === 0 ? (
                        <p className="text-xs text-muted-foreground py-8 text-center">
                          No messages yet
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {messages.slice(0, 3).map((msg) => (
                            <div
                              key={msg._id}
                              onClick={() => {
                                setActiveMessage(msg);
                                setActiveTab("messages");
                              }}
                              className="p-3 rounded-xl bg-muted/40 hover:bg-muted border border-border/60 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-xs truncate max-w-[150px]">
                                  {msg.name}
                                </span>
                                {!msg.read && (
                                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                                )}
                              </div>
                              <p className="text-[11px] text-muted-foreground line-clamp-1">
                                {msg.message}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <a
                      href="/"
                      target="_blank"
                      className="mt-4 pt-3 border-t border-border/50 text-xs text-center text-muted-foreground hover:text-foreground flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> View Live Portfolio
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TAB: PROJECTS */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "projects" && (
              <div className="space-y-6 animate-in fade-in-50 duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Projects</h2>
                    <p className="text-xs text-muted-foreground">
                      View, add, or edit projects shown on your portfolio.
                    </p>
                  </div>
                  <button
                    onClick={openNewProjectModal}
                    className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all cursor-pointer shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Project
                  </button>
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative w-full sm:w-72">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search projects..."
                      value={projectSearch}
                      onChange={(e) => setProjectSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-card border border-border text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto w-full">
                    {["all", "Ecommerce", "Job Portal", "Agriculture & ERP", "News & Media"].map(
                      (cat) => (
                        <button
                          key={cat}
                          onClick={() => setProjectCategoryFilter(cat)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border",
                            projectCategoryFilter === cat
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-card text-muted-foreground border-border hover:text-foreground"
                          )}
                        >
                          {cat === "all" ? "All Categories" : cat}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredProjects.map((proj) => (
                    <div
                      key={proj._id || proj.id}
                      className="rounded-2xl bg-card border border-border overflow-hidden flex flex-col justify-between group hover:border-primary/50 transition-all shadow-2xs"
                    >
                      <div className="relative h-44 bg-muted overflow-hidden">
                        <img
                          src={proj.image || "/projects/gold.png"}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-background/90 backdrop-blur-md border border-border">
                            {proj.category}
                          </span>
                          {proj.featured && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-500 border border-amber-500/30 flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> Featured
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-sm text-foreground mb-1 line-clamp-1">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-3">
                            {proj.description}
                          </p>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {(Array.isArray(proj.tags) ? proj.tags : []).slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-1.5 py-0.5 rounded bg-muted text-[10px] text-muted-foreground font-mono"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-border/50 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {proj.demoUrl && (
                              <a
                                href={proj.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                                title="Live Demo"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                                title="GitHub Code"
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openEditProjectModal(proj)}
                              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(proj._id || proj.id)}
                              className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TAB: SKILLS */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "skills" && (
              <div className="space-y-6 animate-in fade-in-50 duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Skills</h2>
                    <p className="text-xs text-muted-foreground">
                      Manage programming languages, frameworks, and tools shown on your website.
                    </p>
                  </div>
                  <button
                    onClick={openNewSkillModal}
                    className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all cursor-pointer shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Skill
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills.map((skill) => (
                    <div
                      key={skill._id || skill.name}
                      className="p-4 rounded-2xl bg-card border border-border flex items-center justify-between group hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0 border border-border font-mono text-xs uppercase font-bold text-primary">
                          {skill.icon?.slice(0, 3) || "DEV"}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-sm truncate">{skill.name}</h4>
                          <p className="text-[11px] text-muted-foreground capitalize">
                            {skill.category}
                          </p>
                          <span className="inline-block text-[10px] font-mono px-1.5 py-0.2 rounded bg-muted text-muted-foreground border border-border/50 mt-1">
                            {skill.badge}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                        <button
                          onClick={() => openEditSkillModal(skill)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteSkill(skill._id)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TAB: CERTIFICATES */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "certificates" && (
              <div className="space-y-6 animate-in fade-in-50 duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Certificates</h2>
                    <p className="text-xs text-muted-foreground">
                      Add and manage your certificates and qualifications.
                    </p>
                  </div>
                  <button
                    onClick={openNewCertModal}
                    className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all cursor-pointer shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Certificate
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {certificates.map((cert) => (
                    <div
                      key={cert._id || cert.title}
                      className="p-5 rounded-2xl bg-card border border-border flex flex-col justify-between hover:border-primary/50 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                            {cert.category}
                          </span>
                          <span className="text-[11px] text-muted-foreground font-mono">
                            {cert.date}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-foreground mb-1">{cert.title}</h3>
                        <p className="text-xs text-primary/80 font-medium mb-2">{cert.issuer}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                          {cert.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border/50 flex items-center justify-between">
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                        >
                          <FileText className="w-3.5 h-3.5" /> View Credential
                        </a>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openEditCertModal(cert)}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteCert(cert._id)}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TAB: BLOGS */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "blogs" && (
              <div className="space-y-6 animate-in fade-in-50 duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Blog Articles</h2>
                    <p className="text-xs text-muted-foreground">
                      Publish and manage technical articles, system architecture breakdowns, and notes.
                    </p>
                  </div>
                  <button
                    onClick={openNewBlogModal}
                    className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all cursor-pointer shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Article
                  </button>
                </div>

                {blogs.length === 0 ? (
                  <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-border bg-card">
                    <BookOpen className="w-10 h-10 mx-auto text-muted-foreground mb-3 opacity-50" />
                    <h3 className="text-sm font-bold">No blog articles yet</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Click "Add Article" above to publish your first technical piece.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {blogs.map((b) => (
                      <div
                        key={b.slug || b._id}
                        className="rounded-2xl bg-card border border-border overflow-hidden flex flex-col justify-between hover:border-primary/50 transition-all shadow-2xs"
                      >
                        <div>
                          <div className="relative h-36 bg-muted overflow-hidden">
                            <img
                              src={b.coverImage || "/projects/gold.png"}
                              alt={b.title}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-background/90 backdrop-blur-md border border-border">
                              {b.category}
                            </span>
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                              <span>{b.readTime || "5 min read"}</span>
                              <span>•</span>
                              <span>
                                {new Date(b.publishedAt || Date.now()).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                            <h3 className="font-bold text-sm text-foreground line-clamp-2">
                              {b.title}
                            </h3>
                            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {b.summary}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 pt-0 border-t border-border/50 mt-2 flex items-center justify-between">
                          <a
                            href={`/blog/${b.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> View Live
                          </a>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openEditBlogModal(b)}
                              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                              title="Edit Article"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteBlog(b.slug)}
                              className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                              title="Delete Article"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TAB: PROFILE */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "profile" && (
              <form onSubmit={handleProfileSubmit} className="space-y-8 animate-in fade-in-50 duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Profile Settings</h2>
                    <p className="text-xs text-muted-foreground">
                      Update your personal information, CV, and remote work settings.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs flex items-center gap-2 hover:bg-primary/90 transition-all cursor-pointer shadow-md disabled:opacity-60"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                    <span>Save Profile</span>
                  </button>
                </div>

                {/* Profile Photo & Resume Uploader Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-card border border-border">
                  {/* Profile Picture */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-3">
                      Profile Picture
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden border border-border bg-muted shrink-0">
                        <img
                          src={profile.profileImage || "/profile.jpeg"}
                          alt={profile.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-2 flex-1">
                        <input
                          type="text"
                          placeholder="Image URL or upload..."
                          value={profile.profileImage || ""}
                          onChange={(e) => setProfile({ ...profile, profileImage: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                        />
                        <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted text-xs font-medium text-foreground hover:bg-muted/80 cursor-pointer border border-border">
                          {uploadingField === "profileImage" ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Upload className="w-3.5 h-3.5" />
                          )}
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(
                                e,
                                (url) => setProfile((prev) => ({ ...prev, profileImage: url })),
                                "profileImage"
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Resume PDF */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-3">
                      Resume / CV (PDF)
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary shrink-0" />
                        <input
                          type="text"
                          placeholder="Resume link or upload..."
                          value={profile.resume || ""}
                          onChange={(e) => setProfile({ ...profile, resume: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted text-xs font-medium text-foreground hover:bg-muted/80 cursor-pointer border border-border">
                          {uploadingField === "resume" ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Upload className="w-3.5 h-3.5" />
                          )}
                          <span>Upload PDF</span>
                          <input
                            type="file"
                            accept=".pdf,application/pdf"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(
                                e,
                                (url) => setProfile((prev) => ({ ...prev, resume: url })),
                                "resume"
                              )
                            }
                          />
                        </label>
                        {profile.resume && (
                          <a
                            href={profile.resume}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-primary hover:underline"
                          >
                            Preview PDF
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Personal Information Fields */}
                <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                  <h3 className="font-bold text-sm">Personal Details</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profile.name || ""}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Job Title
                      </label>
                      <input
                        type="text"
                        value={profile.title || ""}
                        onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={profile.company || ""}
                        onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Location
                      </label>
                      <input
                        type="text"
                        value={profile.location || ""}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Homepage Animated Titles (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={rolesInput}
                      onChange={(e) => setRolesInput(e.target.value)}
                      placeholder="Full Stack Developer, MERN Stack Specialist, React Developer..."
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs sm:text-sm font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Short Bio
                    </label>
                    <textarea
                      rows={3}
                      value={profile.bio || ""}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs sm:text-sm leading-relaxed"
                    />
                  </div>
                </div>

                {/* Social Links */}
                <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                  <h3 className="font-bold text-sm">Social &amp; Contact Links</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        GitHub Profile URL
                      </label>
                      <input
                        type="text"
                        value={profile.socialLinks?.github || ""}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            socialLinks: { ...profile.socialLinks, github: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="text"
                        value={profile.socialLinks?.linkedin || ""}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            socialLinks: { ...profile.socialLinks, linkedin: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Facebook Profile URL
                      </label>
                      <input
                        type="text"
                        value={profile.socialLinks?.facebook || ""}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            socialLinks: { ...profile.socialLinks, facebook: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        value={profile.email || ""}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Remote Work & Client Meetings */}
                <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-border/60">
                    <h3 className="font-bold text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400" /> Remote Work &amp; Client Calls
                    </h3>
                    <span className="text-xs text-muted-foreground">Quick contact for remote clients</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Meeting Link (Calendly / Cal.com)
                      </label>
                      <input
                        type="url"
                        placeholder="https://calendly.com/your-username/15min"
                        value={profile.calendlyUrl || ""}
                        onChange={(e) => setProfile({ ...profile, calendlyUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                      />
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Enables a &quot;Schedule Call&quot; button on your portfolio.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        WhatsApp Number
                      </label>
                      <input
                        type="text"
                        placeholder="+9779841355789"
                        value={profile.whatsapp || ""}
                        onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                      />
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Direct chat button for clients (include country code, e.g. +977...).
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Work Availability
                      </label>
                      <input
                        type="text"
                        placeholder="Available for Full-Time Remote Roles & Contracts"
                        value={profile.availability || ""}
                        onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Timezone
                      </label>
                      <input
                        type="text"
                        placeholder="UTC+5:45 (Nepal) • US/EU Overlap"
                        value={profile.timezone || ""}
                        onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Change Password */}
                <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                  <h3 className="font-bold text-sm">Change Admin Password</h3>
                  <p className="text-xs text-muted-foreground">
                    Update the password you use to log in to this admin dashboard.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        Current Password
                      </label>
                      <input
                        type="password"
                        placeholder="Current password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1">
                        New Password (at least 6 characters)
                      </label>
                      <input
                        type="password"
                        placeholder="New password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                      />
                    </div>
                  </div>
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleChangePassword}
                      disabled={isChangingPass}
                      className="px-4 py-2 rounded-xl bg-muted text-foreground hover:bg-muted/80 text-xs font-semibold flex items-center gap-1.5 border border-border cursor-pointer disabled:opacity-60"
                    >
                      {isChangingPass && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>Update Password</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TAB: SEO & SOCIAL */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "seo" && (
              <div className="space-y-6 animate-in fade-in-50 duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <Globe className="w-5 h-5 text-primary" /> SEO &amp; Social Previews
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Select a page below to customize its Google search result and social share card.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveSEO}
                    disabled={isSavingSEO}
                    className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all cursor-pointer shadow-md shadow-primary/20 disabled:opacity-60"
                  >
                    {isSavingSEO ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    <span>{isSavingSEO ? "Saving..." : "Save SEO Settings"}</span>
                  </button>
                </div>

                {/* Page Switcher Tabs */}
                <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-card border border-border w-fit">
                  <span className="text-[11px] font-mono font-bold uppercase text-muted-foreground px-2">Page:</span>
                  <button
                    type="button"
                    onClick={() => switchSEOPage("home")}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5",
                      selectedSEOPage === "home"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    🏠 Home (/)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSEOPage("about")}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5",
                      selectedSEOPage === "about"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    👤 About (/about)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSEOPage("projects")}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5",
                      selectedSEOPage === "projects"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    💼 Projects (/projects)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSEOPage("experience")}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5",
                      selectedSEOPage === "experience"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    🏢 Experience (/experience)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSEOPage("blog")}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5",
                      selectedSEOPage === "blog"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    📝 Blog (/blog)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSEOPage("contact")}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5",
                      selectedSEOPage === "contact"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    📬 Contact (/contact)
                  </button>
                  {loadingSEOPage && <Loader2 className="w-3.5 h-3.5 animate-spin text-primary ml-1" />}
                </div>

                {/* Live Previews: Google Search & Social Media Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Google SERP Snippet Preview */}
                  <div className="p-5 rounded-2xl bg-card border border-border shadow-xs">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 text-xs font-bold">
                          G
                        </div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                          Google Search Result Preview
                        </span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-mono">
                        Live Simulation
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-background/90 border border-border/80 font-sans space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center text-[10px] text-primary">
                          🌐
                        </div>
                        <span className="truncate max-w-[280px]">
                          {seo.canonicalUrl || "https://birendrasinghdhami07.com.np"}
                        </span>
                      </div>
                      <h3 className="text-base text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer line-clamp-1">
                        {seo.title || "Birendra Singh Dhami | Full Stack Developer & MERN Specialist"}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {seo.description ||
                          "Birendra Singh Dhami is a Full Stack Developer & MERN Stack Specialist from Nepal specializing in React, Next.js, Node.js, Express.js, MongoDB and modern web applications."}
                      </p>
                    </div>
                  </div>

                  {/* Social Media Card Preview (LinkedIn, WhatsApp, Twitter/X) */}
                  <div className="p-5 rounded-2xl bg-card border border-border shadow-xs">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500 text-xs font-bold">
                          OG
                        </div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                          Social Media Card Preview
                        </span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-mono">
                        WhatsApp / LinkedIn / X
                      </span>
                    </div>

                    <div className="rounded-xl overflow-hidden border border-border/80 bg-background/90">
                      <div className="h-36 sm:h-44 bg-muted relative overflow-hidden flex items-center justify-center">
                        {seo.ogImage ? (
                          <img
                            src={seo.ogImage}
                            alt="OG Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <Upload className="w-8 h-8 opacity-40" />
                            <span className="text-xs">No OG Image Specified</span>
                          </div>
                        )}
                      </div>
                      <div className="p-3 border-t border-border/60 space-y-1">
                        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wide">
                          {(() => {
                            try {
                              return new URL(seo.canonicalUrl || "https://birendrasinghdhami07.com.np").hostname;
                            } catch {
                              return "birendrasinghdhami07.com.np";
                            }
                          })()}
                        </span>
                        <h4 className="text-sm font-bold text-foreground line-clamp-1">
                          {seo.ogTitle || seo.title || "Birendra Singh Dhami | Full Stack Developer"}
                        </h4>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {seo.ogDescription ||
                            seo.description ||
                            "Full Stack Developer Portfolio"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <form onSubmit={handleSaveSEO} className="space-y-6">
                  {/* Primary Meta Tags */}
                  <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-border/60">
                      <h3 className="text-sm font-semibold flex items-center gap-2">
                        <Search className="w-4 h-4 text-primary" /> Google Search Information
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-xs font-medium text-foreground">
                            Page Title (Shown on Google) *
                          </label>
                          <span
                            className={cn(
                              "text-[10px] font-mono",
                              (seo.title?.length || 0) > 60
                                ? "text-amber-500 font-bold"
                                : "text-muted-foreground"
                            )}
                          >
                            {seo.title?.length || 0} / 60 recommended
                          </span>
                        </div>
                        <input
                          type="text"
                          required
                          value={seo.title || ""}
                          onChange={(e) => setSeo({ ...seo, title: e.target.value })}
                          placeholder="e.g. Birendra Singh Dhami | Full Stack Developer"
                          className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-xs font-medium text-foreground">
                            Description (Snippet under Google link) *
                          </label>
                          <span
                            className={cn(
                              "text-[10px] font-mono",
                              (seo.description?.length || 0) > 160
                                ? "text-amber-500 font-bold"
                                : "text-muted-foreground"
                            )}
                          >
                            {seo.description?.length || 0} / 160 recommended
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          required
                          value={seo.description || ""}
                          onChange={(e) => setSeo({ ...seo, description: e.target.value })}
                          placeholder="Short summary of this page..."
                          className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1">
                          Keywords (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={seoKeywordsInput}
                          onChange={(e) => setSeoKeywordsInput(e.target.value)}
                          placeholder="React, Next.js, Node.js, Web Developer"
                          className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-foreground mb-1">
                            Canonical URL
                          </label>
                          <input
                            type="url"
                            value={seo.canonicalUrl || ""}
                            onChange={(e) => setSeo({ ...seo, canonicalUrl: e.target.value })}
                            placeholder="https://birendrasinghdhami07.com.np"
                            className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-foreground mb-1">
                            Google Visibility
                          </label>
                          <select
                            value={seo.robots || "index, follow"}
                            onChange={(e) => setSeo({ ...seo, robots: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                          >
                            <option value="index, follow">Show on Google (index, follow)</option>
                            <option value="noindex, follow">Hide from Google (noindex)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Open Graph & Social Sharing Card */}
                  <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-border/60">
                      <h3 className="text-sm font-semibold flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-400" /> Social Card Preview (WhatsApp, LinkedIn, Twitter)
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1">
                          Social Share Thumbnail Image
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={seo.ogImage || ""}
                            onChange={(e) => setSeo({ ...seo, ogImage: e.target.value })}
                            placeholder="Image URL or upload..."
                            className="flex-1 px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                          />
                          <label className="px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-xs font-medium flex items-center gap-1.5 cursor-pointer border border-primary/20 shrink-0">
                            {uploadingField === "ogImage" ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Upload className="w-3.5 h-3.5" />
                            )}
                            <span>Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(
                                  e,
                                  (url) => setSeo({ ...seo, ogImage: url }),
                                  "ogImage"
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-foreground mb-1">
                            Social Title (Optional override)
                          </label>
                          <input
                            type="text"
                            value={seo.ogTitle || ""}
                            onChange={(e) => setSeo({ ...seo, ogTitle: e.target.value })}
                            placeholder="Defaults to Page Title"
                            className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-foreground mb-1">
                            Social Description (Optional override)
                          </label>
                          <input
                            type="text"
                            value={seo.ogDescription || ""}
                            onChange={(e) => setSeo({ ...seo, ogDescription: e.target.value })}
                            placeholder="Defaults to Page Description"
                            className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary outline-hidden"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={isSavingSEO}
                      className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all cursor-pointer shadow-md shadow-primary/20 disabled:opacity-60"
                    >
                      {isSavingSEO ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                      <span>{isSavingSEO ? "Saving Changes..." : "Save SEO Settings"}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TAB: MESSAGES */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "messages" && (
              <div className="space-y-6 animate-in fade-in-50 duration-300">
                <div>
                  <h2 className="text-xl font-bold">Messages</h2>
                  <p className="text-xs text-muted-foreground">
                    Messages sent to you from the website contact form.
                  </p>
                </div>

                {messages.length === 0 ? (
                  <div className="py-16 text-center rounded-2xl bg-card border border-border">
                    <Mail className="w-10 h-10 text-muted-foreground mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-semibold">No messages yet</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Messages sent through your contact form will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((msg) => (
                      <div
                        key={msg._id}
                        className={cn(
                          "p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4",
                          msg.read
                            ? "bg-card/60 border-border text-muted-foreground"
                            : "bg-card border-primary/40 text-foreground shadow-xs"
                        )}
                      >
                        <div
                          className="flex-1 cursor-pointer"
                          onClick={() => setActiveMessage(msg)}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm text-foreground">{msg.name}</span>
                            <span className="text-xs text-muted-foreground font-mono">
                              &lt;{msg.email}&gt;
                            </span>
                            {!msg.read && (
                              <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-primary/20 text-primary">
                                New
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-medium text-foreground/90">{msg.subject}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                            {msg.message}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleToggleMessageRead(msg)}
                            className="px-2.5 py-1 rounded-lg text-xs border border-border/80 hover:bg-muted cursor-pointer"
                          >
                            {msg.read ? "Mark Unread" : "Mark Read"}
                          </button>
                          <a
                            href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || "Portfolio Contact")}`}
                            className="p-1.5 rounded-lg text-primary hover:bg-primary/10"
                            title="Reply via Email"
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleDeleteMessage(msg._id)}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: PROJECT (ADD / EDIT) */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {projectModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-5 border-b border-border flex items-center justify-between">
                <h3 className="font-bold text-base">
                  {editingProject ? "Edit Project" : "Add New Project"}
                </h3>
                <button
                  onClick={() => setProjectModalOpen(false)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProject} className="p-6 overflow-y-auto space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      placeholder="e.g. ShopNest Marketplace"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Category
                    </label>
                    <select
                      value={projectForm.category}
                      onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    >
                      <option value="Ecommerce">Ecommerce</option>
                      <option value="Job Portal">Job Portal</option>
                      <option value="Agriculture & ERP">Agriculture &amp; ERP</option>
                      <option value="News & Media">News &amp; Media</option>
                      <option value="SaaS & Web App">SaaS &amp; Web App</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Your Engineering Role
                    </label>
                    <input
                      type="text"
                      value={projectForm.role || ""}
                      onChange={(e) => setProjectForm({ ...projectForm, role: e.target.value })}
                      placeholder="e.g. Lead Full Stack Architect"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Key Metrics (e.g. Page Load: 850ms, Score: 98/100)
                    </label>
                    <input
                      type="text"
                      value={projectForm.metricsStr || ""}
                      onChange={(e) => setProjectForm({ ...projectForm, metricsStr: e.target.value })}
                      placeholder="Page Load: 850ms, Lighthouse: 98/100"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={projectForm.description}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, description: e.target.value })
                    }
                    placeholder="Brief summary of features, tech stack, and impact..."
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      The Challenge / Problem (Case Study)
                    </label>
                    <textarea
                      rows={2}
                      value={projectForm.problem || ""}
                      onChange={(e) => setProjectForm({ ...projectForm, problem: e.target.value })}
                      placeholder="What was the business problem or challenge?"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      The Solution &amp; Architecture (Case Study)
                    </label>
                    <textarea
                      rows={2}
                      value={projectForm.solution || ""}
                      onChange={(e) => setProjectForm({ ...projectForm, solution: e.target.value })}
                      placeholder="How did you solve it technically?"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs leading-relaxed"
                    />
                  </div>
                </div>

                {/* Image upload / URL */}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Project Thumbnail Image
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={projectForm.image}
                      onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                      placeholder="/projects/gold.png or upload image"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                    />
                    <label className="px-3 py-2 rounded-xl bg-muted text-xs font-medium hover:bg-muted/80 cursor-pointer border border-border shrink-0 flex items-center gap-1.5">
                      {uploadingField === "projectImage" ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(
                            e,
                            (url) => setProjectForm((prev) => ({ ...prev, image: url })),
                            "projectImage"
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={projectForm.tags}
                    onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })}
                    placeholder="React, Next.js, Node.js, MongoDB"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Key Highlights (comma-separated)
                  </label>
                  <textarea
                    rows={2}
                    value={projectForm.highlights}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, highlights: e.target.value })
                    }
                    placeholder="Role-Based Access Control, Real-Time Socket.IO, Payment Integration..."
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs leading-relaxed"
                  />
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Shown as bullet points on the project detail page.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Live Demo URL
                    </label>
                    <input
                      type="url"
                      value={projectForm.demoUrl}
                      onChange={(e) => setProjectForm({ ...projectForm, demoUrl: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      GitHub Repository URL
                    </label>
                    <input
                      type="url"
                      value={projectForm.githubUrl}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, githubUrl: e.target.value })
                      }
                      placeholder="https://github.com/..."
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="featuredProj"
                    checked={projectForm.featured}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, featured: e.target.checked })
                    }
                    className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="featuredProj" className="text-xs font-medium cursor-pointer">
                    Show as Featured Project on homepage
                  </label>
                </div>

                <div className="pt-4 border-t border-border flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setProjectModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium border border-border hover:bg-muted cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 flex items-center gap-1.5 cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Save Project</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: SKILL (ADD / EDIT) */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {skillModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base">{editingSkill ? "Edit Skill" : "Add Skill"}</h3>
                <button
                  onClick={() => setSkillModalOpen(false)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveSkill} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Skill Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={skillForm.name}
                    onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                    placeholder="e.g. Next.js, Redis, Docker"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Category *
                  </label>
                  <select
                    value={skillForm.category}
                    onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                  >
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend &amp; APIs</option>
                    <option value="database">Database</option>
                    <option value="tools">Tools &amp; DevOps</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Icon Identifier
                  </label>
                  <input
                    type="text"
                    value={skillForm.icon}
                    onChange={(e) => setSkillForm({ ...skillForm, icon: e.target.value })}
                    placeholder="react, nodejs, mongodb, etc."
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Skill Subtitle / Note
                  </label>
                  <input
                    type="text"
                    value={skillForm.role}
                    onChange={(e) => setSkillForm({ ...skillForm, role: e.target.value })}
                    placeholder="e.g. Framework, Runtime, Database"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Badge Text
                  </label>
                  <input
                    type="text"
                    value={skillForm.badge}
                    onChange={(e) => setSkillForm({ ...skillForm, badge: e.target.value })}
                    placeholder="Daily Driver, Production Grade"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                  />
                </div>

                <div className="pt-4 border-t border-border flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSkillModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium border border-border hover:bg-muted cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 flex items-center gap-1.5 cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Save Skill</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: CERTIFICATE (ADD / EDIT) */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {certModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base">
                  {editingCert ? "Edit Certificate" : "Add Certificate"}
                </h3>
                <button
                  onClick={() => setCertModalOpen(false)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveCert} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Certificate Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={certForm.title}
                    onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                    placeholder="e.g. Full Stack MERN Specialization"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Issued By *
                    </label>
                    <input
                      type="text"
                      required
                      value={certForm.issuer}
                      onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                      placeholder="e.g. Coursera, Udemy, University"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      value={certForm.category}
                      onChange={(e) => setCertForm({ ...certForm, category: e.target.value })}
                      placeholder="Full Stack / MERN"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>
                </div>

                {/* File upload / URL */}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Certificate File (PDF or Image) *
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      required
                      value={certForm.fileUrl}
                      onChange={(e) => setCertForm({ ...certForm, fileUrl: e.target.value })}
                      placeholder="/certificate/... or upload file"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                    />
                    <label className="px-3 py-2 rounded-xl bg-muted text-xs font-medium hover:bg-muted/80 cursor-pointer border border-border shrink-0 flex items-center gap-1.5">
                      {uploadingField === "certFile" ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      <span>Upload</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(
                            e,
                            (url) => setCertForm((prev) => ({ ...prev, fileUrl: url })),
                            "certFile"
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Skills Covered (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={certForm.skills}
                    onChange={(e) => setCertForm({ ...certForm, skills: e.target.value })}
                    placeholder="React.js, Node.js, Express, MongoDB"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={certForm.description}
                    onChange={(e) => setCertForm({ ...certForm, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs leading-relaxed"
                  />
                </div>

                <div className="pt-4 border-t border-border flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setCertModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium border border-border hover:bg-muted cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 flex items-center gap-1.5 cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Save Certificate</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: BLOG CREATE / EDIT */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {blogModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl p-6 my-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                <h3 className="font-bold text-base flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  {editingBlog ? "Edit Blog Article" : "Write New Technical Article"}
                </h3>
                <button
                  onClick={() => setBlogModalOpen(false)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveBlog} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={blogForm.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      const autoSlug = editingBlog
                        ? blogForm.slug
                        : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                      setBlogForm({ ...blogForm, title, slug: autoSlug });
                    }}
                    placeholder="e.g. Why We Migrated to Next.js 14 App Router"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      URL Slug *
                    </label>
                    <input
                      type="text"
                      required
                      value={blogForm.slug}
                      onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                      placeholder="e.g. migrating-to-nextjs-14"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      placeholder="e.g. Next.js & React, Database & Backend"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Read Time
                    </label>
                    <input
                      type="text"
                      value={blogForm.readTime}
                      onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                      placeholder="e.g. 5 min read"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1">
                      Author
                    </label>
                    <input
                      type="text"
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      placeholder="e.g. Birendra Singh Dhami"
                      className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Cover Image URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={blogForm.coverImage}
                      onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })}
                      placeholder="e.g. /projects/gold.png or https://..."
                      className="flex-1 px-3 py-2 rounded-xl bg-background border border-border text-xs"
                    />
                    <label className="px-3 py-2 rounded-xl bg-muted hover:bg-muted/80 text-xs font-medium border border-border flex items-center gap-1.5 cursor-pointer shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingField === "blogCover" ? "Uploading..." : "Upload"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploadingField === "blogCover"}
                        onChange={(e) =>
                          handleFileUpload(e, (url) => setBlogForm((prev) => ({ ...prev, coverImage: url })), "blogCover")
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Summary (Short Teaser) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={blogForm.summary}
                    onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                    placeholder="Brief 1-2 sentence overview of what this article covers..."
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={blogForm.tags}
                    onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                    placeholder="e.g. Next.js 14, React, Server Components, Architecture"
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Full Content (Markdown Supported: ## headings, ```code snippets, * bullets)
                  </label>
                  <textarea
                    rows={8}
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    placeholder="Write article content using markdown (## Subheadings, ```javascript code blocks, * bullet lists)..."
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs font-mono leading-relaxed"
                  />
                </div>

                <div className="pt-4 border-t border-border flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setBlogModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium border border-border hover:bg-muted cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 flex items-center gap-1.5 cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{editingBlog ? "Update Article" : "Publish Article"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: MESSAGE DETAIL VIEW */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {activeMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                <div>
                  <h3 className="font-bold text-base">{activeMessage.subject}</h3>
                  <p className="text-xs text-muted-foreground">
                    From {activeMessage.name} ({activeMessage.email})
                  </p>
                </div>
                <button
                  onClick={() => setActiveMessage(null)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4">
                <p className="text-xs font-mono text-muted-foreground uppercase mb-1">
                  Message Body
                </p>
                <div className="p-4 rounded-xl bg-muted/40 border border-border text-sm leading-relaxed whitespace-pre-wrap">
                  {activeMessage.message}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <button
                  onClick={() => handleToggleMessageRead(activeMessage)}
                  className="text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  {activeMessage.read ? "Mark as Unread" : "Mark as Read"}
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(activeMessage.subject || "Portfolio Contact")}`}
                    className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" /> Reply Email
                  </a>
                  <button
                    onClick={() => handleDeleteMessage(activeMessage._id)}
                    className="p-2 rounded-xl text-destructive hover:bg-destructive/10"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
