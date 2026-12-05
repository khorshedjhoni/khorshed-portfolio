import dotenv from "dotenv";

dotenv.config();

const splitOrigins = (value) => (value || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number.parseInt(process.env.PORT || "5000", 10),
  clientOrigins: splitOrigins(process.env.CLIENT_URLS || "http://localhost:5173"),
  emailUser: process.env.EMAIL_USER || "",
  emailPass: process.env.EMAIL_PASS || "",
  contactTo: process.env.CONTACT_TO || "khorshedjhoni@gmail.com",
  resumeFile: process.env.RESUME_FILE || "",
});

if (!Number.isInteger(env.port) || env.port < 1 || env.port > 65535) {
  throw new Error("PORT must be a valid TCP port between 1 and 65535.");
}
