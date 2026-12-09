export const env = {
  DATA_PROVIDER: (process.env.DATA_PROVIDER || "mock") as "mock" | "mongodb",
  MONGODB_URI: process.env.MONGODB_URI || "",
  MONGODB_DB_NAME: process.env.MONGODB_DB_NAME || "spectra_lab",
  AUTH_SECRET:
    process.env.AUTH_SECRET || "dev-only-insecure-secret-change-in-production",
  ADMIN_INITIAL_EMAIL:
    process.env.ADMIN_INITIAL_EMAIL || "admin@spectra-lab.example.edu",
  ADMIN_INITIAL_NAME: process.env.ADMIN_INITIAL_NAME || "Lab Administrator",
  ADMIN_INITIAL_PASSWORD:
    process.env.ADMIN_INITIAL_PASSWORD || "ChangeMe123!",
  SMTP_HOST: process.env.SMTP_HOST || "",
  SMTP_PORT: Number(process.env.SMTP_PORT || 587),
  SMTP_USER: process.env.SMTP_USER || "",
  SMTP_PASS: process.env.SMTP_PASS || "",
  CONTACT_RECEIVER_EMAIL: process.env.CONTACT_RECEIVER_EMAIL || "",
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export function isEmailConfigured(): boolean {
  return Boolean(
    env.SMTP_HOST &&
      env.SMTP_USER &&
      env.SMTP_PASS &&
      env.CONTACT_RECEIVER_EMAIL
  );
}
