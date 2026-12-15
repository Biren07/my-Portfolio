import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, default: "Birendra Singh Dhami" },
    title: { type: String, default: "Full Stack Developer" },
    headline: { type: String, default: "Hey, I'm Birendra Dhami. Full Stack Developer." },
    bio: {
      type: String,
      default:
        "Specialized in architecting modern full-stack web applications at JavTech Infosys. I engineer high-performance React/Next.js user interfaces, scalable Node.js/Express APIs, and structured MongoDB databases that solve real-world business problems.",
    },
    company: { type: String, default: "JavTech Infosys" },
    location: { type: String, default: "Lalitpur, Nepal" },
    email: { type: String, default: "dhamib610@gmail.com" },
    phone: { type: String, default: "+9779841355789" },
    roles: {
      type: [String],
      default: [
        "Full Stack Developer",
        "MERN Stack Engineer",
        "React & Next.js Specialist",
        "Node.js & API Builder",
      ],
    },
    stats: {
      yearsExperience: { type: String, default: "2+" },
      shippedProjects: { type: String, default: "6+" },
      location: { type: String, default: "Lalitpur, Nepal" },
    },
    socialLinks: {
      github: { type: String, default: "https://github.com/Biren07" },
      linkedin: {
        type: String,
        default: "https://www.linkedin.com/in/birendra-c-ingh-dhami-6264b7279",
      },
      facebook: { type: String, default: "https://www.facebook.com/share/1B9EAuN8Wx/" },
      email: { type: String, default: "mailto:dhamib610@gmail.com" },
    },
    profileImage: { type: String, default: "/profile.jpeg" },
    resume: { type: String, default: "/Birendra_Singh_Dhami_Resume_Company.pdf" },
    calendlyUrl: { type: String, default: "" },
    whatsapp: { type: String, default: "+9779841355789" },
    availability: { type: String, default: "Available for Full-Time Remote & Contract Roles" },
    timezone: { type: String, default: "UTC+5:45 (Nepal) • US/EU Overlap" },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
