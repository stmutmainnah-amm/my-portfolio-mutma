"use client";
import { motion } from "framer-motion";

export const MENUS = [
  "Home",
  "About Me",
  "Coursework",
  "Tech Stack",
  "Projects",
  "Experience",
  "Certificates",
  "Contact",
];

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <nav className="sticky top-5 z-50 flex justify-center px-4">
      <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/15 bg-neutral-950/75 p-1.5 shadow-[0_0_30px_rgba(99,102,241,0.2)] backdrop-blur-xl">
        {MENUS.map((menu) => {
          const isActive = activeTab === menu;
          return (
            <button
              key={menu}
              onClick={() => setActiveTab(menu)}
              className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                isActive ? "text-neutral-950 font-bold" : "text-neutral-400 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activePill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 shadow-[0_0_15px_rgba(34,211,238,0.6)]"
                />
              )}
              <span className="relative z-10">{menu}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}