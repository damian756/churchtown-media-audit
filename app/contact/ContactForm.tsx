"use client";

import { useState } from "react";
import Link from "next/link";
import { NAP } from "@/lib/site";

/** The message form (Formspree). The page around it is app/contact/page.tsx. */
export default function ContactForm() {
  const FORMSPREE_ID = "mpqjzyby";
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setStatus("success");
      } else {
        alert(`Sorry, something went wrong. Please try again, or email ${NAP.emailDamian} directly.`);
        setStatus("idle");
      }
    } catch {
      alert(`Sorry, the message could not be sent. Please email ${NAP.emailDamian} directly.`);
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <div className="card form sent" role="status">
        <p>Thank you. Your message has been sent, and Damian will reply by email.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn deep">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card form">
      <div className="two">
        <label>
          Name
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" placeholder="Your email address" />
        </label>
      </div>
      <label>
        This is about
        <select name="service">
          <option>The company</option>
          <option>A consultation</option>
          <option>Press</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        Your question
        <textarea
          name="message"
          required
          rows={6}
          placeholder="A line about you, your question, and any dates that matter."
        />
      </label>
      <div className="send">
        <p>
          Your message goes to Damian. See the <Link href="/privacy">privacy notice</Link>.
        </p>
        <button type="submit" disabled={status === "submitting"} className="btn deep">
          {status === "submitting" ? "Sending" : "Send message"}
        </button>
      </div>
    </form>
  );
}
