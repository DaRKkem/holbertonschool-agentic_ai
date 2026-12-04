/* Contact.jsx Component */

import GradientBackground from "./GradientBackground.jsx";

function Contact() {
  return (
    <section
      id="contact-section"
      className="relative py-24 flex flex-col justify-center items-center border-b border-surface overflow-hidden"
    >
      {/* Gradient Background */}
      <GradientBackground className=""/>

      <div className="container-page">
        {/* Eyebrow */}
        <p className="badge">
          <span className="block text-[8px]">✦</span>
          Start your AI Journey
          <span className="block text-[8px]">✦</span>
        </p>

        {/* Title */}
        <h2 className="section-title">
          Ready to Explore
          <span className="block text-accent-soft">Agentic AI?</span>
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
            className="btn-primary"
            targer="_blank"
            rel="noopener noreferrer"
          >
            Enroll at Holberton School →
          </a>
          <a
            href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
            className="btn-ghost"
            targer="_blank"
            rel="noopener noreferrer"
          >
            Need more information?
          </a>
        </div>
      </div>
      <div>
        
      </div>
    </section>
  );
}

export default Contact;
