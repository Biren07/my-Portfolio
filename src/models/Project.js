import mongoose from "mongoose";

const MetricSchema = new mongoose.Schema(
  {
    label: { type: String, default: "" },
    value: { type: String, default: "" },
  },
  { _id: false }
);

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, default: "Ecommerce" },
    description: { type: String, required: true },
    role: { type: String, default: "Full Stack Engineer" },
    problem: { type: String, default: "" },
    solution: { type: String, default: "" },
    metrics: { type: [MetricSchema], default: [] },
    loomUrl: { type: String, default: "" },
    image: { type: String, default: "/projects/gold.png" },
    tags: { type: [String], default: [] },
    demoUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    liveStatus: { type: String, default: "Live in Production" },
    accentColor: { type: String, default: "from-amber-500 via-yellow-500 to-amber-600" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
