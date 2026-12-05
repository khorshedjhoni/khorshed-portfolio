import { env } from "../config/env.js";
import { getMailer } from "../config/mailer.js";
import { validateContactPayload } from "../validators/contact.validator.js";

export async function sendContactMessage(req, res, next) {
  const validation = validateContactPayload(req.body);
  if (validation.error) {
    return res.status(400).json({ message: validation.error });
  }

  const mailer = getMailer();
  if (!mailer) {
    return res.status(503).json({
      message: "The contact form is temporarily unavailable. Please email khorshedjhoni@gmail.com directly.",
    });
  }

  const { name, email, message } = validation.data;

  try {
    await mailer.sendMail({
      from: `Portfolio Contact Form <${env.emailUser}>`,
      to: env.contactTo,
      replyTo: { name, address: email },
      subject: `Portfolio enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return res.status(200).json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return next(Object.assign(new Error("Unable to send your message right now. Please try again later."), { statusCode: 502 }));
  }
}
