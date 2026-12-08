import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    pitch: { type: String, required: true, trim: true },
    bio: { type: String, default: "" },
    avatar: { type: String, default: "" },
    resumeUrl: { type: String, default: "/resume.pdf" },
    resumeFile: {
      data: { type: Buffer, select: false },
      contentType: { type: String, default: "application/pdf", select: false },
      filename: { type: String, default: "Sumit_Kumar_Resume.pdf", select: false },
    },
    email: { type: String, default: "" },
    location: { type: String, default: "" },
    availability: { type: String, default: "" },
    openToWork: { type: Boolean, default: true },
    quickFacts: [{ label: { type: String, required: true }, value: { type: String, required: true } }],
    socials: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      x: { type: String, default: "" },
      leetcode: { type: String, default: "" },
    },
    roles: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);
