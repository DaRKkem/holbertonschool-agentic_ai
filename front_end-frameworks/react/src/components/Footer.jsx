/* Footer.jsx Component */

import { BrainCircuit } from "lucide-react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black px-6">
      <div className="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 flex flex-col items-start gap-4">
          {/* Logo/Description/SocialNetworks */}
          <a href="#top" className="flex-center gap-2">
           <div className="icon-box w-7 h-7 text-xs font-black">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <span className="text-sm font-bold">Agentic AI</span>
          </a>
          <p className="text-xs text-text-dim">Explore the future of development with Agentic AI.</p>
          <div className="flex items-center gap-2">

            {/* Instagram */}
            <a
              href="https://www.instagram.com/holbertonfrance/"
              className="w-8 h-8 flex-center rounded-md border border-line bg-bg hover:bg-accent transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram"></i>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@holbertonfrance"
              className="w-8 h-8 flex-center rounded-md border border-line bg-bg hover:bg-accent transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <i className="bi bi-tiktok"></i>
            </a>

            {/* X */}
            <a
              href="https://x.com/HolbertonFRA"
              className="w-8 h-8 flex-center rounded-md border border-line bg-bg hover:bg-accent transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <i className="bi bi-twitter-x"></i>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@HolbertonFrance"
              className="w-8 h-8 flex-center rounded-md border border-line bg-bg hover:bg-accent transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <i className="bi bi-youtube"></i>
            </a>
          </div>
        </div>

        {/* Navigaton */}
        <div>
          <h3 className="mb-4 text-sm font-bold">Navigation</h3>
          <ul className="text-xs text-text-dim flex flex-col justify-start items-start gap-2">
            <li><a href="#hero-section" className="hover:text-text">Hero section</a></li>
            <li><a href="#about-section" className="hover:text-text">About</a></li>
            <li><a href="#features-section" className="hover:text-text">Features</a></li>
            <li><a href="#insights-section" className="hover:text-text">Insights</a></li>
            <li><a href="#contact-section" className="hover:text-text">Contact</a></li>
          </ul>
        </div>

        {/* Holberton School */}
        <div>
          <h3 className="mb-4 text-sm font-bold">Holberton School</h3>
          <ul className="text-xs text-text-dim flex flex-col justify-start items-start gap-2">
            <li><a href="https://www.holbertonschool.fr/" className="hover:text-text" target="_blank" rel="noopener noreferrer">About</a></li>
            <li><a href="https://www.holbertonschool.fr/methodologie" className="hover:text-text" target="_blank" rel="noopener noreferrer">Methodology</a></li>
            <li><a href="https://www.holbertonschool.fr/a-propos" className="hover:text-text" target="_blank" rel="noopener noreferrer">Story</a></li>
            <li><a href="https://www.holbertonschool.fr/agenda" className="hover:text-text" target="_blank" rel="noopener noreferrer">Agenda</a></li>
          </ul>
        </div>

        {/* Curriculum */}
        <div>
          <h3 className="mb-4 text-sm font-bold">Curriculum</h3>
          <ul className="text-xs text-text-dim flex flex-col justify-start items-start gap-2">
            <li><a href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering" className="hover:text-text" target="_blank" rel="noopener noreferrer">Bachelor</a></li>
            <li><a href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme" className="hover:text-text" target="_blank" rel="noopener noreferrer">Program</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-2 text-xs text-text-dim border-t border-surface">
        <p>
          © {year}{" "}
           <a href="https://github.com/DaRKkem" target="_blank" rel="noopener noreferrer">
             Damien Rossi
           </a>
        </p>
        <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
      </div>
    </footer>
  );
}

export default Footer;
