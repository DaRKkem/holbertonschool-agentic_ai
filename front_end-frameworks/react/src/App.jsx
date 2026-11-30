import { Rocket } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-900 text-white">
      <Rocket className="w-12 h-12 text-sky-400" aria-hidden="true" />
      <h1 className="text-4xl font-bold">React & Vite</h1>
      <h2 className="text-xl text-slate-300">Project setup with Tailwind CSS</h2>
    </main>
  )
}

export default App
