/* Contact.jsx Component */

import { useState } from "react";
import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-react";
import GradientBackground from "./GradientBackground.jsx";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedBack] = useState("Please fill all required fields.");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value});
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setIsSending(true);
    setFeedBack("Sending...");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSending(false);
    setFeedBack("Message sent!");
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => {
      setFeedBack("Please fill all required fields.");
    }, 3000);
  }

  const isNameValid = formData.name.trim().length >= 2;
  const isEmailValid = formData.email.includes("@") && formData.email.includes(".");
  const isMessageValid = formData.message.trim().length >= 10;
  const isFormValid = isNameValid && isEmailValid && isMessageValid;

  return (
    <section
      id="contact-section"
      className="relative py-24 flex flex-col justify-center items-center border-b border-surface overflow-hidden"
    >
      {/* Gradient Background */}
      <GradientBackground />

      <div className="container-page">
        {/* Eyebrow */}
        <p className="badge">
          <span className="block text-[8px]">✦</span>
          Start your AI Journey
          <span className="block text-[8px]">✦</span>
        </p>

        {/* Title */}
        <h2 className="section-title text-5xl md:text-7xl">
          Ready to Explore
          <span className="block text-accent-soft">Agentic AI?</span>
        </h2>

        {/* Buttons*/}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Enroll at Holberton School →
          </a>
          <a
            href="https://www.holbertonschool.fr/admission"
            className="btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Need more information?
          </a>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-text-dim">
          <span className="flex items-center gap-2"><FolderCode className="w-4 h-4 text-accent"/> Project-based learning</span>
          <span className="flex items-center gap-2"><Users className="w-4 h-4 text-accent"/>Peer learning environment</span>
          <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent"/>AI-powered workflows</span>
        </div>

        {/* Form */}
        <form
          className="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-line bg-bg/80 backdrop-blur shadow-2xl shadow-bg/40"
          onSubmit={handleSubmit}
        >
          {/* F1 */}
          <div className="field">
            <label
              htmlFor="name"
              className="field-label"
            >
              <User className="w-4 h-4 text-accent"/>
              Full name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name..."
              autoComplete="off"
              className={`field-input
                ${isNameValid ? "focus:border-accent" : "focus:border-red-500"}`}
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* F2 */}
          <div className="field">
            <label
              htmlFor="email"
              className="field-label"
            >
              <AtSign className="w-4 h-4 text-accent"/>
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="off"
              className={`field-input
                ${isEmailValid ? "focus:border-accent" : "focus:border-red-500"}`}
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* F3 */}
          <div className="field">
            <label
              htmlFor="message"
              className="field-label"
            >
              <Mail className="w-4 h-4 text-accent"/>
              Message
            </label>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your project or learning goals!"
              autoComplete="off"
              className={`field-input min-h-32 resize-none
                ${isMessageValid ? "focus:border-accent" : "focus:border-red-500"}`}
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={!isFormValid || isSending}
            className="btn-primary shadow-accent/40 w-full disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Send message
          </button>

          {/* FeedBack */}
          <p className="min-h-5 text-sm text-text-dim">{feedback}</p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
