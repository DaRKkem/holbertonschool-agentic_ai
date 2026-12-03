/* Header.jsx Component */

import { BrainCircuit } from "lucide-react";

function Header() {
  return (
    <header className="fixed top-0 right-0 left-0 w-full z-50 text-text border-b border-surface bg-bg/80 backdrop-blur">
      <div className="max-w-6xl mx-auto h-14 px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#top" className="flex-center gap-2">
          <div className="icon-box w-7 h-7 text-xs font-black">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold">Agentic AI</span>
        </a>

        {/* Navigation */}
        <nav className="flex-center gap-8 text-xs text-text-dim">
          <ul className="hidden md:flex-center gap-8">
            <li><a href="#about-section" className="hover:text-text">About</a></li>
            <li><a href="#features-section" className="hover:text-text">Features</a></li>
            <li><a href="#insights-section" className="hover:text-text">Insights</a></li>
            <li><a href="#contact-section" className="hover:text-text">Contact</a></li>
          </ul>

          {/* CTA */}
          <a
            href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
            className="btn-primary text-text"
            target="_blank"
            rel="noopener noreferrer"
          >
            Enroll now
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
