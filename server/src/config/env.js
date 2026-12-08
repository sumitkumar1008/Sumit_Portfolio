import "dotenv/config";
import { z } from "zod";

const emptyToUndefined = (val) => (val === "" ? undefined : val);

const schema = z.object({
  PORT: z.preprocess(emptyToUndefined, z.coerce.number().default(5000)),
  NODE_ENV: z.preprocess(
    emptyToUndefined,
    z.enum(["development", "test", "production"]).default("development")
  ),
  MONGO_URI: z.string().min(1, "MONGO_URI is required"),
  CLIENT_URL: z.string().url("CLIENT_URL must be a valid URL (e.g. http://localhost:5173)"),
  JWT_ACCESS_SECRET: z.string().min(32, "JWT_ACCESS_SECRET must be at least 32 characters"),
  JWT_REFRESH_SECRET: z.string().min(32, "JWT_REFRESH_SECRET must be at least 32 characters"),
  ADMIN_EMAIL: z.string().email("ADMIN_EMAIL must be a valid email"),
  ADMIN_PASSWORD: z.string().min(10, "ADMIN_PASSWORD must be at least 10 characters"),
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(""),
  CLOUDINARY_API_KEY: z.string().optional().default(""),
  CLOUDINARY_API_SECRET: z.string().optional().default(""),
  SMTP_HOST: z.string().optional().default(""),
  SMTP_PORT: z.preprocess(emptyToUndefined, z.coerce.number().default(587)),
  SMTP_USER: z.string().optional().default(""),
  SMTP_PASS: z.string().optional().default(""),
  CONTACT_EMAIL: z.string().email().or(z.literal("")).optional().default(""),
  GITHUB_USERNAME: z.string().optional().default(""),
  GITHUB_TOKEN: z.string().optional().default(""),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  console.error(
    `\nInvalid or missing environment configuration.\nCopy server/.env.example to server/.env and set valid values:\n${details}\n`
  );
  process.exit(1);
}

export const env = parsed.data;
