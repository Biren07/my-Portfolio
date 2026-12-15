import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    category: { type: String, default: "Full Stack / MERN" },
    fileUrl: { type: String, required: true },
    description: { type: String, default: "" },
    skills: { type: [String], default: [] },
    accentColor: { type: String, default: "from-primary via-purple-500 to-pink-500" },
    badgeColor: { type: String, default: "bg-primary/15 text-primary border-primary/30" },
    date: { type: String, default: "Verified Credential" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Certificate || mongoose.model("Certificate", CertificateSchema);
