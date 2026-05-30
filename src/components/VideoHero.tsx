"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { heroThumb } from "@/lib/videos";

export function VideoHero() {
  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}>
      <Image src={heroThumb} alt="Videos" fill style={{ objectFit: "cover" }} priority unoptimized />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(5,8,16,1))" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#CCFF00", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", marginLeft: "auto", marginRight: "auto" }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="#000"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <h1 style={{ color: "#fff", fontSize: "clamp(2.5rem,6vw,5rem)", fontWeight: 900, textAlign: "center", margin: 0 }}>
            Visual <span style={{ color: "#CCFF00" }}>Reels</span>
          </h1>
        </motion.div>
      </div>
      <motion.div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, transparent, #CCFF00)" }} />
        <svg width="16" height="16" fill="none" stroke="#CCFF00" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </div>
  );
}
