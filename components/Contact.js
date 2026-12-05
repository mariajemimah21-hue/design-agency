"use client";
import { useState } from "react";

const field = "w-full rounded-lg border border-slate-300 p-3";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus("Please fill in all fields.");
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus("Please enter a valid email.");
    } else {
      setStatus("Thank you! Your message has been received.");
      setForm({ name: "", email: "", message: "" });
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-xl px-6 py-12">
      <h2 className="text-center text-3xl font-bold">Contact Us</h2>
      <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-4">
        <input name="name" aria-label="Name" placeholder="Name" value={form.name} onChange={handleChange} className={field} />
        <input name="email" type="email" aria-label="Email" placeholder="Email" value={form.email} onChange={handleChange} className={field} />
        <textarea name="message" aria-label="Message" placeholder="Message" rows={4} value={form.message} onChange={handleChange} className={field} />
        <button type="submit" className="w-full rounded-full bg-violet-600 py-3 text-white hover:bg-violet-700">
          Send Message
        </button>
        <p role="status" className="text-center">{status}</p>
      </form>
    </section>
  );
}