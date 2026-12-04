/* Contact.jsx Component */

import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-react";
import GradientBackground from "./GradientBackground.jsx";

function Contact() {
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
        <form className="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-line bg-bg/80 backdrop-blur shadow-2xl shadow-bg/40">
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
              className="field-input"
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
              className="field-input"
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
              className="field-input min-h-32 resize-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled
            className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
            target="_blank"
            rel="noopener noreferrer"
          >
            Send message
          </button>

          <p className="-mt-3 text-sm text-text-dim">Please fill all required fields.</p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
