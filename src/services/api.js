const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

// Helper for authorized headers
const authHeaders = (token) => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
});

// Admin Auth Login
export const adminLogin = async (username, password) => {
  return await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
};

// Profile
export const getProfile = async () => {
  return await fetch(`${BASE_URL}/profile`);
};

export const updateProfile = async (data, token) => {
  return await fetch(`${BASE_URL}/profile`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

// Projects
export const getProjects = async () => {
  return await fetch(`${BASE_URL}/projects`);
};

export const createProject = async (data, token) => {
  return await fetch(`${BASE_URL}/projects`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const updateProject = async (id, data, token) => {
  return await fetch(`${BASE_URL}/projects/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const deleteProject = async (id, token) => {
  return await fetch(`${BASE_URL}/projects/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Skills
export const getSkills = async () => {
  return await fetch(`${BASE_URL}/skills`);
};

export const createSkill = async (data, token) => {
  return await fetch(`${BASE_URL}/skills`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const updateSkill = async (id, data, token) => {
  return await fetch(`${BASE_URL}/skills/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const deleteSkill = async (id, token) => {
  return await fetch(`${BASE_URL}/skills/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Certificates
export const getCertificates = async () => {
  return await fetch(`${BASE_URL}/certificates`);
};

export const createCertificate = async (data, token) => {
  return await fetch(`${BASE_URL}/certificates`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const updateCertificate = async (id, data, token) => {
  return await fetch(`${BASE_URL}/certificates/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const deleteCertificate = async (id, token) => {
  return await fetch(`${BASE_URL}/certificates/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Contact Messages
export const submitContact = async (formData) => {
  return await fetch(`${BASE_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
};

export const getContacts = async (token) => {
  return await fetch(`${BASE_URL}/contact`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateContactStatus = async (id, read, token) => {
  return await fetch(`${BASE_URL}/contact/${id}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify({ read }),
  });
};

export const deleteContact = async (id, token) => {
  return await fetch(`${BASE_URL}/contact/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
};

// File Upload (Images & PDFs)
export const uploadFile = async (formData, token) => {
  return await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
};

// Change Admin Password
export const changePassword = async (currentPassword, newPassword, token) => {
  return await fetch(`${BASE_URL}/auth/change-password`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ currentPassword, newPassword }),
  });
};

// SEO Management
export const getSEO = async (page = "home") => {
  return await fetch(`${BASE_URL}/seo?page=${encodeURIComponent(page)}`);
};

export const updateSEO = async (data, token) => {
  return await fetch(`${BASE_URL}/seo`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

// Testimonials Management
export const getTestimonials = async () => {
  return await fetch(`${BASE_URL}/testimonials`);
};

export const createTestimonial = async (data, token) => {
  return await fetch(`${BASE_URL}/testimonials`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const updateTestimonial = async (id, data, token) => {
  return await fetch(`${BASE_URL}/testimonials/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const deleteTestimonial = async (id, token) => {
  return await fetch(`${BASE_URL}/testimonials/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Blog Management
export const getBlogs = async () => {
  return await fetch(`${BASE_URL}/blog`);
};

export const getBlogBySlug = async (slug) => {
  return await fetch(`${BASE_URL}/blog/${encodeURIComponent(slug)}`);
};

export const createBlog = async (data, token) => {
  return await fetch(`${BASE_URL}/blog`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const updateBlog = async (slug, data, token) => {
  return await fetch(`${BASE_URL}/blog/${encodeURIComponent(slug)}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
};

export const deleteBlog = async (slug, token) => {
  return await fetch(`${BASE_URL}/blog/${encodeURIComponent(slug)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
};
