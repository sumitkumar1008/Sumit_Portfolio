import Message from "../models/Message.js";
import Profile from "../models/Profile.js";
import { createHttpError } from "../middleware/error.js";
import { sendContactEmails } from "../utils/sendEmail.js";

export const createMessage = async (data) => {
  const saved = await Message.create(data);
  const profile = await Profile.findOne().select("email name").lean();

  sendContactEmails({
    name: data.name,
    email: data.email,
    contact: data.contact || "",
    message: data.message,
    ownerEmail: profile?.email,
    ownerName: profile?.name || "Sumit Kumar",
  }).catch(() => {});

  return saved;
};

export const listMessages = async () => {
  return Message.find().sort({ createdAt: -1 }).lean();
};

export const updateMessageRead = async (id, read) => {
  const updated = await Message.findByIdAndUpdate(id, { read }, { new: true }).lean();
  if (!updated) {
    throw createHttpError(404, "Message not found");
  }
  return updated;
};

export const deleteMessage = async (id) => {
  const deleted = await Message.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw createHttpError(404, "Message not found");
  }
  return deleted;
};
