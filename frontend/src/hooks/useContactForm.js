import { useState } from "react";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const initialForm = { name: "", email: "", message: "" };

export function useContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, success: "", error: "" });

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setStatus((current) => ({ ...current, success: "", error: "" }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, success: "", error: "" });

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.message || "Your message could not be sent. Please try again.");
      }

      setFormData(initialForm);
      setStatus({ loading: false, success: "Thanks for reaching out. Your message has been sent.", error: "" });
    } catch (error) {
      setStatus({
        loading: false,
        success: "",
        error: error instanceof Error
          ? error.message
          : "Unable to contact the server. You can email me directly at khorshedjhoni@gmail.com.",
      });
    }
  };

  return { formData, status, updateField, submit };
}
