export function projectSlug(project) {
  return project.title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function projectKey(project) {
  return project._id ? String(project._id) : projectSlug(project);
}

export function projectHref(project) {
  return `/projects/${encodeURIComponent(projectKey(project))}`;
}

export function projectActions(project) {
  const retiredDemo = /^https?:\/\/(?:kisan-agrovet-agriculture-nepal-2025|news-portal-website-2025)\.vercel\.app\/?(?:[?#].*)?$/i;
  const demo = /^https?:\/\//i.test(project.demoUrl) && !retiredDemo.test(project.demoUrl) ? project.demoUrl : null;
  const repository = /^https:\/\/github\.com\/[^/]+\/[^/?#]+/i.test(project.githubUrl)
    ? project.githubUrl.replace(/\.git(?=$|[?#])/i, "")
    : null;
  return { demo, repository };
}

export function projectHighlights(project) {
  if (/^shopnest\b/i.test(project.title)) {
    return ["Multi-vendor marketplace", "Merchant dashboard", "Shopping cart", "Khalti checkout"];
  }
  if (/^new bishwakarma\b/i.test(project.title)) {
    return ["Jewelry catalog", "Daily gold and silver rates", "Bridal collections"];
  }
  if (/^dreamdock\b/i.test(project.title)) {
    return ["Job filters", "Online applications", "Résumé screening"];
  }
  return [];
}
