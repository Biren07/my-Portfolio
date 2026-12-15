"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-primary/30 via-purple-600/20 to-pink-500/10 blur-[120px]" />
      </div>

      {/* Background tech grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-md w-full text-center flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* 404 Visual Monogram Badge */}
        <div className="relative mb-6">
          <div className="p-1 rounded-3xl bg-gradient-to-tr from-primary via-purple-500 to-pink-500 shadow-[0_0_50px_-10px_rgba(168,85,247,0.5)]">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[1.4rem] bg-card flex flex-col items-center justify-center border border-border backdrop-blur-xl">
              <span className="font-mono text-3xl sm:text-4xl font-black bg-gradient-to-br from-white via-primary to-purple-400 bg-clip-text text-transparent">
                404
              </span>
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">
                NOT FOUND
              </span>
            </div>
          </div>
        </div>

        {/* Heading & Subtext */}
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground mb-2">
          Page Not Found
        </h1>
        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-6 max-w-xs">
          The requested page could not be located or may have been moved.
        </p>

        {/* Action Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-xs sm:text-sm shadow-md hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </motion.div>
    </div>
  );
}
