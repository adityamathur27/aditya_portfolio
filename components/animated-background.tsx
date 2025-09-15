"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function AnimatedBackground() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setMounted(true);
    
    const updateSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";
  const particleCount = windowSize.width < 768 ? 10 : 20; // Fewer particles on mobile

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${
        isDark 
          ? "from-slate-900 via-purple-900/20 to-slate-900" 
          : "from-blue-50 via-indigo-50 to-purple-50"
      }`} />

      {/* Animated Particles */}
      {[...Array(particleCount)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-2 h-2 rounded-full ${
            isDark ? "bg-white/10" : "bg-blue-200/30"
          }`}
          initial={{
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
          }}
          animate={{
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
          }}
          transition={{
            duration: Math.random() * 10 + 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}

      {/* Animated Blobs */}
      <motion.div
        className={`absolute top-1/4 -left-4 w-48 sm:w-72 h-48 sm:h-72 ${
          isDark ? "bg-purple-600/10" : "bg-blue-300/20"
        } rounded-full mix-blend-multiply filter blur-xl`}
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className={`absolute top-1/3 -right-4 w-48 sm:w-72 h-48 sm:h-72 ${
          isDark ? "bg-indigo-600/10" : "bg-purple-300/20"
        } rounded-full mix-blend-multiply filter blur-xl`}
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className={`absolute -bottom-8 left-10 sm:left-20 w-48 sm:w-72 h-48 sm:h-72 ${
          isDark ? "bg-emerald-600/10" : "bg-indigo-300/20"
        } rounded-full mix-blend-multiply filter blur-xl`}
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Grid Pattern */}
      <div 
        className={`absolute inset-0 ${
          isDark 
            ? "bg-[url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\" viewBox=\"0 0 60 60\"><path d=\"M0 0h60v60H0V0zm30 30v30h30V30H30z\" fill=\"%23ffffff\" fill-opacity=\"0.02\"/></svg>')] " 
            : "bg-[url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\" viewBox=\"0 0 60 60\"><path d=\"M0 0h60v60H0V0zm30 30v30h30V30H30z\" fill=\"%23000000\" fill-opacity=\"0.04\"/></svg>')] "
        }`}
      />
    </div>
  );
}