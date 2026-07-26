"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { createSiteApi } from "@/lib/api";

const api = createSiteApi("US");

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.submitLead({
        ...formData,
        interest: ["buying", "selling", "renting", "investing"].includes(formData.subject)
          ? formData.subject
          : "buying",
        source: "contact",
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="card flex flex-col items-center py-12 text-center">
        <CheckCircle className="h-12 w-12 text-primary" />
        <h3 className="mt-4 text-xl font-semibold text-heading">Message Sent!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Thank you for reaching out. Our team will get back to you within 1-2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-field">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="input-field"
            placeholder="John Smith"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="email" className="label-field">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="input-field"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="label-field">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="input-field"
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="subject" className="label-field">
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            required
            className="input-field"
            value={formData.subject}
            onChange={handleChange}
          >
            <option value="">Select a topic</option>
            <option value="buying">Home Buying</option>
            <option value="selling">Home Selling</option>
            <option value="renting">Renting</option>
            <option value="investing">Property Investing</option>
            <option value="general">General Inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label-field">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="input-field resize-none"
          placeholder="How can we help you?"
          value={formData.message}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn-primary gap-2" disabled={loading}>
        <Send className="h-4 w-4" />
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
