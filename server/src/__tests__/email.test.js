import { describe, it, expect, vi, beforeEach } from "vitest";
import nodemailer from "nodemailer";

process.env.NODE_ENV = "test";
process.env.MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/portfolio_test";
process.env.CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
process.env.JWT_ACCESS_SECRET =
  process.env.JWT_ACCESS_SECRET || "test_access_secret_minimum_32_characters_long";
process.env.JWT_REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET || "test_refresh_secret_minimum_32_characters_long";
process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "strong_admin_password_123";
process.env.SMTP_HOST = "smtp.gmail.com";
process.env.SMTP_PORT = "587";
process.env.SMTP_USER = "sender@example.com";
process.env.SMTP_PASS = "app_password_1234";

const sendMailMock = vi.fn(async () => ({ messageId: "test-id" }));
vi.spyOn(nodemailer, "createTransport").mockReturnValue({ sendMail: sendMailMock });

const { sendContactEmails } = await import("../utils/sendEmail.js");

describe("Contact Email Notification & Auto-Reply", () => {
  beforeEach(() => {
    sendMailMock.mockClear();
  });

  it("sends direct email to owner and auto-reply email back to sender", async () => {
    await sendContactEmails({
      name: "Jane Doe",
      email: "jane@company.com",
      contact: "+91 9876543210",
      message: "Hello Sumit, we want to discuss an SDE role.",
      ownerEmail: "sumitkr0810@gmail.com",
      ownerName: "Sumit Kumar",
    });

    expect(sendMailMock).toHaveBeenCalledTimes(2);

    const ownerCall = sendMailMock.mock.calls[0][0];
    expect(ownerCall.to).toBe("sumitkr0810@gmail.com");
    expect(ownerCall.replyTo).toBe("jane@company.com");
    expect(ownerCall.text).toContain("Contact: +91 9876543210");
    expect(ownerCall.text).toContain("Hello Sumit, we want to discuss an SDE role.");

    const replyCall = sendMailMock.mock.calls[1][0];
    expect(replyCall.to).toBe("jane@company.com");
    expect(replyCall.replyTo).toBe("sumitkr0810@gmail.com");
    expect(replyCall.text).toContain("Thank you for contacting me");
    expect(replyCall.text).toContain("will respond to you soon");
  });
});
