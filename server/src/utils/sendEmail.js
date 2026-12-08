import nodemailer from "nodemailer";
import { env } from "../config/env.js";

let cachedTransporter = null;

export const isSmtpConfigured = () =>
  Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);

const getTransporter = () => {
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
  }
  return cachedTransporter;
};

export const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const sendEmail = async ({ to, replyTo, subject, text, html, fromName = "Sumit Kumar Portfolio" }) => {
  if (!isSmtpConfigured()) {
    if (env.NODE_ENV !== "test") {
      console.warn("SMTP not configured (set SMTP_HOST, SMTP_USER, SMTP_PASS in server/.env); skipping email.");
    }
    return false;
  }

  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"${fromName}" <${env.SMTP_USER}>`,
    to: to || env.CONTACT_EMAIL || env.ADMIN_EMAIL,
    replyTo,
    subject,
    text,
    ...(html ? { html } : {}),
  });

  return true;
};

export const sendContactEmails = async ({
  name,
  email,
  contact = "",
  message,
  ownerEmail,
  ownerName = "Sumit Kumar",
}) => {
  const receiver = ownerEmail || env.CONTACT_EMAIL || env.ADMIN_EMAIL;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeContact = escapeHtml(contact.trim());
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  const safeOwner = escapeHtml(ownerName);

  const contactTextLine = contact.trim() ? `\nContact: ${contact.trim()}` : "";
  const contactHtmlLine = safeContact ? `<br /><strong>Contact:</strong> ${safeContact}` : "";

  const ownerPromise = sendEmail({
    to: receiver,
    replyTo: email,
    fromName: `${name} via Portfolio`,
    subject: `New portfolio message from ${name}`,
    text: `You received a new contact message from your portfolio.\n\nName: ${name}\nEmail: ${email}${contactTextLine}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
        <h2 style="margin-bottom: 8px;">New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${safeName}<br /><strong>Email:</strong> ${safeEmail}${contactHtmlLine}</p>
        <div style="margin-top: 12px; padding: 12px; border-left: 3px solid #2563eb; background: #f8fafc;">
          ${safeMessage}
        </div>
      </div>
    `,
  });

  const autoReplyPromise = sendEmail({
    to: email,
    replyTo: receiver,
    fromName: ownerName,
    subject: `Thank you for contacting ${ownerName}`,
    text: `Hi ${name},\n\nThank you for contacting me. I have received your message and will respond to you soon.\n\nYour message:\n"${message}"\n\nBest regards,\n${ownerName}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
        <p>Hi ${safeName},</p>
        <p>Thank you for contacting me. I have received your message and will respond to you soon.</p>
        <p style="margin-top: 12px; color: #4b5563;"><strong>Copy of your message:</strong></p>
        <blockquote style="margin: 8px 0; padding: 10px 14px; border-left: 3px solid #16a34a; background: #f8fafc; color: #374151;">
          ${safeMessage}
        </blockquote>
        <p style="margin-top: 16px;">Best regards,<br /><strong>${safeOwner}</strong></p>
      </div>
    `,
  });

  const results = await Promise.allSettled([ownerPromise, autoReplyPromise]);
  results.forEach((res, idx) => {
    if (res.status === "rejected" && env.NODE_ENV !== "test") {
      console.error(`Failed to send ${idx === 0 ? "owner notification" : "auto-reply"} email:`, res.reason);
    }
  });
  return results;
};
