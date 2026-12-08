import Profile from "../models/Profile.js";

export const getProfile = async () => {
  return Profile.findOne().lean();
};

export const upsertProfile = async (data) => {
  return Profile.findOneAndUpdate({}, data, {
    new: true,
    upsert: true,
    runValidators: true,
  }).lean();
};

export const saveResumeFile = async ({
  data,
  contentType = "application/pdf",
  filename = "Sumit_Kumar_Resume.pdf",
}) => {
  const versionedUrl = `/api/v1/profile/resume?v=${Date.now()}`;
  return Profile.findOneAndUpdate(
    {},
    {
      resumeFile: { data, contentType, filename },
      resumeUrl: versionedUrl,
    },
    { new: true, upsert: true }
  ).lean();
};

export const getResumeFile = async () => {
  return Profile.findOne()
    .select("+resumeFile.data +resumeFile.contentType +resumeFile.filename resumeUrl")
    .lean();
};
