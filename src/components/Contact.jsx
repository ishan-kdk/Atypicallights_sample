import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const API = "http://localhost:5000/api/messages";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(key, value) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to send message"
        );
      }

      setStatus("Your message has been sent successfully.");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="contact-section">
      <p className="section-label">GET IN TOUCH</p>

      <h2>
        Let's create
        <br />
        <span>something different.</span>
      </h2>

      <p className="contact-description">
        For collaborations, photography projects,
        creative ideas or simply to say hello.
      </p>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={(e) =>
            updateField("name", e.target.value)
          }
          required
          maxLength={100}
        />

        <input
          type="email"
          placeholder="Your email"
          value={form.email}
          onChange={(e) =>
            updateField("email", e.target.value)
          }
          required
          maxLength={254}
        />

        <input
          type="text"
          placeholder="Subject"
          value={form.subject}
          onChange={(e) =>
            updateField("subject", e.target.value)
          }
          maxLength={200}
        />

        <textarea
          placeholder="Your message..."
          value={form.message}
          onChange={(e) =>
            updateField("message", e.target.value)
          }
          rows={5}
          required
          maxLength={5000}
        />

        <button
          type="submit"
          className="contact-button"
          disabled={loading}
        >
          {loading ? "SENDING..." : "SEND MESSAGE"}
          <ArrowUpRight size={18} />
        </button>

        {status && (
          <p className="contact-status">
            {status}
          </p>
        )}
      </form>
    </section>
  );
}