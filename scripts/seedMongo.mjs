import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { defaultProfile, defaultProjects, defaultSkills, defaultCertificates, defaultBlogPosts, defaultPageSEO } from "../src/lib/seedData.js";

const uri = process.env.MONGO_URI || process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio";

async function main() {
  console.log("Connecting to MongoDB Atlas...");
  await mongoose.connect(uri, { dbName: "portfolio" });
  console.log("Connected successfully!");

  // User
  const User = mongoose.models.User || mongoose.model("User", new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, default: "Birendra Singh Dhami" },
    title: { type: String, default: "Full Stack Developer" },
    headline: { type: String, default: "Hey, I'm Birendra Dhami. Full Stack Developer." },
    bio: { type: String, default: "" },
    company: { type: String, default: "JavTech Infosys" },
    location: { type: String, default: "Lalitpur, Nepal" },
    email: { type: String, default: "dhamib610@gmail.com" },
    phone: { type: String, default: "+9779841355789" },
    roles: [String],
    stats: {
      yearsExperience: String,
      shippedProjects: String,
      location: String,
    },
    socialLinks: {
      github: String,
      linkedin: String,
      facebook: String,
      email: String,
    },
    profileImage: String,
    resume: String,
    calendlyUrl: String,
    whatsapp: String,
    availability: String,
    timezone: String,
  }, { timestamps: true }));

  let admin = await User.findOne({ username: "admin" });
  const hashedPassword = await bcrypt.hash("admin123", 10);
  if (!admin) {
    admin = await User.create({
      ...defaultProfile,
      username: "admin",
      password: hashedPassword,
      availability: "Available for Full-Time Remote Roles & Contracts",
      timezone: "UTC+5:45 (Nepal) • US/EU Overlap",
      whatsapp: "+9779841355789",
    });
    console.log("Admin user created! Login: admin / admin123");
  } else {
    admin.password = hashedPassword;
    admin.name = defaultProfile.name;
    admin.title = defaultProfile.title;
    admin.headline = defaultProfile.headline;
    admin.bio = defaultProfile.bio;
    admin.roles = defaultProfile.roles;
    admin.stats = defaultProfile.stats;
    admin.socialLinks = defaultProfile.socialLinks;
    admin.profileImage = defaultProfile.profileImage;
    admin.resume = defaultProfile.resume;
    admin.availability = "Available for Full-Time Remote Roles & Contracts";
    admin.timezone = "UTC+5:45 (Nepal) • US/EU Overlap";
    admin.whatsapp = "+9779841355789";
    await admin.save();
    console.log("Admin user updated with full profile data!");
  }

  // Projects
  const Project = mongoose.models.Project || mongoose.model("Project", new mongoose.Schema({
    title: String, category: String, description: String, role: String, problem: String, solution: String,
    metrics: [{ label: String, value: String }], loomUrl: String, image: String, tags: [String],
    demoUrl: String, githubUrl: String, highlights: [String], liveStatus: String,
    accentColor: String, featured: Boolean, order: Number
  }, { timestamps: true }));

  await Project.deleteMany({});
  await Project.insertMany(defaultProjects);
  console.log(`Seeded ${defaultProjects.length} case study projects into MongoDB!`);

  // Skills
  const Skill = mongoose.models.Skill || mongoose.model("Skill", new mongoose.Schema({
    name: String, category: String, icon: String, role: String, badge: String, order: Number
  }, { timestamps: true }));

  const existingSkills = await Skill.countDocuments();
  if (existingSkills === 0) {
    await Skill.insertMany(defaultSkills);
    console.log(`Seeded ${defaultSkills.length} skills into MongoDB!`);
  } else {
    console.log(`Skills already exist (${existingSkills})`);
  }

  // Certificates
  const Certificate = mongoose.models.Certificate || mongoose.model("Certificate", new mongoose.Schema({
    title: String, issuer: String, category: String, fileUrl: String, description: String,
    skills: [String], accentColor: String, badgeColor: String, date: String, order: Number
  }, { timestamps: true }));

  const existingCerts = await Certificate.countDocuments();
  if (existingCerts === 0) {
    await Certificate.insertMany(defaultCertificates);
    console.log(`Seeded ${defaultCertificates.length} certificates into MongoDB!`);
  } else {
    console.log(`Certificates already exist (${existingCerts})`);
  }

  // Blogs
  const Blog = mongoose.models.Blog || mongoose.model("Blog", new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    summary: { type: String, required: true },
    content: { type: String, default: "" },
    coverImage: { type: String, default: "/projects/gold.png" },
    category: { type: String, default: "Full Stack" },
    tags: { type: [String], default: [] },
    readTime: { type: String, default: "5 min read" },
    author: { type: String, default: "Birendra Singh Dhami" },
    publishedAt: { type: Date, default: Date.now },
    featured: { type: Boolean, default: true },
  }, { timestamps: true }));

  await Blog.deleteMany({});
  await Blog.insertMany(defaultBlogPosts);
  console.log(`Seeded ${defaultBlogPosts.length} technical blog articles into MongoDB Atlas!`);

  // SEO
  const SEO = mongoose.models.SEO || mongoose.model("SEO", new mongoose.Schema({
    page: String, title: String, description: String, keywords: [String],
    canonicalUrl: String, ogImage: String, ogTitle: String, ogDescription: String, robots: String
  }, { timestamps: true }));

  for (const [pageKey, pageData] of Object.entries(defaultPageSEO)) {
    const existing = await SEO.findOne({ page: pageKey });
    if (!existing) {
      await SEO.create(pageData);
      console.log(`Seeded SEO for page: ${pageKey}`);
    }
  }

  console.log("\nALL DATABASE COLLECTIONS ARE LIVE AND SEEDED IN MONGODB ATLAS!");
  process.exit(0);
}

main().catch(err => {
  console.error("Seed failed:", err);
  process.exit(1);
});
