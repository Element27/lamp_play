import { useState } from "react"
import { Moon, Sun } from "lucide-react"

export default function GlassSwitch({ on, setOn }) {


  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => setOn(prev => !prev)}
      className={`
        relative h-8 w-16 rounded-xl
        transition-colors duration-300
        focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400

        bg-white/10 backdrop-blur-md
        border border-white/20
        shadow-[inset_0_0_10px_rgba(255,255,255,0.15)]

        ${on ? "bg-blue-500/20" : ""}
      `}
    >
      {/* Thumb */}
      <span
        className={`h-[100%] w-1/2
          absolute top-1/2 -translate-y-1/2 rounded-full overflow-hidden
          flex items-center justify-center 

          transition-all duration-300 ease-out



          ${on ? " translate-x-full bg-[#00243F] text-white" : "translate-x-0 bg-[#00243F] text-[#003D69]  "}
        `}
      >
        <Sun className=" drop-shadow size-4" />
        {/* {on ? (
        ) : (
          <Moon size={16} className="text-slate-800 drop-shadow" />
        )} */}
      </span>
    </button>
  )
}
