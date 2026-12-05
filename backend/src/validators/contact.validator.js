const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(payload) {
  const name = typeof payload?.name === "string" ? payload.name.trim() : "";
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !message) {
    return { error: "Name, email, and message are required." };
  }
  if (name.length < 2 || name.length > 80) {
    return { error: "Name must be between 2 and 80 characters." };
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { error: "Please provide a valid email address." };
  }
  if (message.length < 10 || message.length > 5000) {
    return { error: "Message must be between 10 and 5000 characters." };
  }

  return { data: { name, email, message } };
}
