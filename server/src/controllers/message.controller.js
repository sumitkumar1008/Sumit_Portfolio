import * as messageService from "../services/message.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createMessage = asyncHandler(async (req, res) => {
  const created = await messageService.createMessage({
    ...req.body,
    ip: req.ip || "",
  });
  res.status(201).json({ success: true, data: created });
});

export const listMessages = asyncHandler(async (_req, res) => {
  const messages = await messageService.listMessages();
  res.json({ success: true, data: messages });
});

export const updateMessageRead = asyncHandler(async (req, res) => {
  const updated = await messageService.updateMessageRead(String(req.params.id), req.body.read);
  res.json({ success: true, data: updated });
});

export const deleteMessage = asyncHandler(async (req, res) => {
  await messageService.deleteMessage(String(req.params.id));
  res.json({ success: true, message: "Message deleted" });
});
