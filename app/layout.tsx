import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import CinematicOverlays from "./components/CinematicOverlays";

export const metadata: Metadata = {
  title: "JESKO JETS | Private Aviation Reimagined",
  description: "Experience the future of flight with Jesko Jets. Elite cinematic aviation engineered for visionaries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-white">
        <Preloader />
        <CustomCursor />
        <CinematicOverlays />
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
