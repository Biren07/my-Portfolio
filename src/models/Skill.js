import mongoose from "mongoose";

const SkillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["frontend", "backend", "database", "tools"],
      default: "frontend",
    },
    icon: { type: String, default: "react" },
    role: { type: String, default: "Core Technology" },
    badge: { type: String, default: "Production Grade" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Skill || mongoose.model("Skill", SkillSchema);
