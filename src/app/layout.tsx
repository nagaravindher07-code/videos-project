import type { Metadata } from "next";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Noise } from "@/components/Noise";
import "./globals.css";

export const metadata: Metadata = {
  title: "Videos · Visual Stories",
  description: "Visual Stories — video collection",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "#050810", color: "#fff", margin: 0, padding: 0 }}>
        <SmoothScroll>
          <Noise />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
