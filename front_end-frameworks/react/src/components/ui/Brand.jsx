/* Brand.jsx Compenent */

import { BrainCircuit } from "lucide-react";

function Brand() {
  return (
    <a href="#top" className="flex-center gap-2">
      <div className="icon-box w-7 h-7 text-xs font-black">
        <BrainCircuit className="w-4 h-4" />
      </div>
      <span className="text-sm font-bold">Agentic AI</span>
    </a>
  );
}

export default Brand;
