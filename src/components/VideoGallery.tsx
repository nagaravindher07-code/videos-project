"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { videos } from "@/lib/videos";

export function VideoGallery() {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <section style={{ background: "#050810", padding: "5rem 1.25rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.75rem" }}>
          <div style={{ width: 24, height: 1, background: "#CCFF00" }} />
          <span style={{ color: "#CCFF00", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.3em" }}>REELS</span>
        </div>
        <h2 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, color: "#fff", marginBottom: "3rem" }}>
          The <span style={{ color: "#CCFF00" }}>Collection</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {videos.map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }}
              style={{ borderRadius: 16, overflow: "hidden", background: "#1a1f3a", border: "1px solid rgba(204,255,0,0.1)", cursor: "pointer" }}>
              {playing === i ? (
                <video src={v.src} autoPlay controls style={{ width: "100%", display: "block", maxHeight: 360, background: "#000" }} onEnded={() => setPlaying(null)} />
              ) : (
                <motion.div whileHover={{ scale: 1.02 }} style={{ position: "relative", paddingTop: "56.25%", background: "#0a0e27" }}
                  onClick={() => setPlaying(i)}>
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                    <motion.div whileHover={{ scale: 1.15 }} style={{ width: 60, height: 60, borderRadius: "50%", background: "#CCFF00", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="#000"><path d="M8 5v14l11-7z"/></svg>
                    </motion.div>
                    <p style={{ color: "#fff", fontWeight: 700, fontSize: "1rem", margin: 0 }}>{v.title}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
