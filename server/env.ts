import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("production"),
  BASE_URL: z.string().optional(),
  BASE_URL_OTHER_PORT: z.string().optional(),
  ADMIN_PASSWORD: z.string().optional(),
  JWT_SECRET: z.string().optional(),
  OPENROUTER_API_KEY: z.string().optional(),
  
  // Shuffle feature APIs
  HUBSPOT_API_KEY: z.string().optional(),
  SERPER_API_KEY: z.string().optional(),
  
  // Email configuration
  EMAIL_HOST: z.string().default("smtp.gmail.com"),
  EMAIL_PORT: z.string().default("587"),
  EMAIL_USER: z.string().optional(),
  EMAIL_PASSWORD: z.string().optional(),
  EMAIL_FROM: z.string().default("noreply@lucy-accessibility.com"),
  EMAIL_ENABLED: z.string().default("false").transform(val => val === "true"),
});

// Use safeParse to avoid crashes during build when env vars aren't set
const result = envSchema.safeParse(process.env);

// Only log errors in development, fail silently during build
if (!result.success && process.env.NODE_ENV !== "production") {
  console.warn("Environment validation warnings:", result.error.format());
}

export const env = result.success ? result.data : envSchema.parse({
  NODE_ENV: process.env.NODE_ENV || "production",
  // Set safe defaults for required fields during build
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "changeme",
  JWT_SECRET: process.env.JWT_SECRET || "changeme-secret-key-minimum-32-characters",
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY || "not-set",
  ...process.env,
});
