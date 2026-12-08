import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["job", "internship", "freelance", "education"],
      default: "job",
    },
    startDate: { type: String, required: true },
    endDate: { type: String, default: "" },
    current: { type: Boolean, default: false },
    location: { type: String, default: "" },
    bullets: [{ type: String }],
    techUsed: [{ type: String }],
    certificateUrl: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

experienceSchema.index({ order: 1 });

export default mongoose.model("Experience", experienceSchema);
