import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, required: true, lowercase: true, trim: true },
    summary: { type: String, default: "" },
    description: { type: String, default: "" },
    role: { type: String, default: "Solo" },
    duration: { type: String, default: "" },
    techStack: [{ type: String }],
    features: [{ type: String }],
    metrics: [{ label: String, value: String }],
    architectureImage: { type: String, default: "" },
    images: [{ url: String, publicId: String, caption: { type: String, default: "" } }],
    liveUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    videoUrl: { type: String, default: "" },
    caseStudy: {
      problem: { type: String, default: "" },
      solution: { type: String, default: "" },
      decisions: [{ type: String }],
      challenges: [{ type: String }],
      result: { type: String, default: "" },
    },
    category: {
      type: String,
      enum: ["fullstack", "frontend", "backend", "other"],
      default: "fullstack",
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ featured: 1, order: 1 });
projectSchema.index({ category: 1, order: 1 });

export default mongoose.model("Project", projectSchema);
