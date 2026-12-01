import { BrainCircuit } from 'lucide-react'

function Header() {
  return (
    <header className ="fixed top-0 right-0 left-0 w-full  text-main border-b border-darken bg-darkest/80 backdrop-blur z-50">
      <div className="max-w-6xl mx-auto h-14 px-6 flex justify-between items-center">
        <a href="#top" className="flex flex-row justify-center items-center gap-2">
          <div className="w-7 h-7 flex flex-row justify-center items-center text-xs font-black rounded-lg bg-btn shadow-lg shadow-btn/40"><BrainCircuit /></div>
          <span className="text-sm font-bold">Agentic IA</span>
        </a>
        <nav className="flex flex-row justify-center items-center gap-8 text-xs text-dark">
          <ul className="hidden md:flex flex-row justify-center items-center gap-8">
            <li><a href="#about-section" className="hover:text-slate-50">About</a></li>
            <li><a href="#features-section" className="hover:text-slate-50">Features</a></li>
            <li><a href="#insights-section" className="hover:text-slate-50">Insights</a></li>
            <li><a href="#contact-section" className="hover:text-slate-50">Contact</a></li>
          </ul>
          <a href="https://www.holbertonschool.fr/rejoindre-lhippocamp" className="px-4 py-2 text-main font-semibold rounded-md bg-btn hover:bg-btn2 shadow-lg shadow-btn/30" target="_blank" rel="noopener noreferrer">Enroll now</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
