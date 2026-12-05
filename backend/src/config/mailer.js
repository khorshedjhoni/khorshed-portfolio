import nodemailer from "nodemailer";
import { env } from "./env.js";

let transporter;

export function getMailer() {
  if (!env.emailUser || !env.emailPass) {
    return null;
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: env.emailUser,
        pass: env.emailPass,
      },
    });
  }

  return transporter;
}
