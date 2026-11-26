"use client";
import { motion } from "framer-motion";

const TECH_TAGS = [
  "Artificial Intelligence",
  "Big Data (PySpark & Hadoop)",
  "Web Development (React & Laravel)",
  "AR / VR Unity 3D",
  "Cyber Security & Networking",
  "Python & R Programming",
];

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-neutral-950/80 py-3 backdrop-blur-md">
      <motion.div
        className="flex whitespace-nowrap gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 24 }}
      >
        {[...TECH_TAGS, ...TECH_TAGS, ...TECH_TAGS].map((tag, idx) => (
          <div key={idx} className="flex items-center gap-4 text-xs sm:text-sm font-mono tracking-wider text-neutral-300 uppercase">
            <span className="text-cyan-400">✦</span>
            <span>{tag}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}