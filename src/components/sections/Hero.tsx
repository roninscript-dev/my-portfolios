"use client";

import { motion, Variants } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = "roninscript.dev";

  useEffect(() => {
    const handleTyping = () => {
      setDisplayText((current) => {
        if (isDeleting) return fullText.substring(0, current.length - 1);
        return fullText.substring(0, current.length + 1);
      });
    };

    const timer = setTimeout(handleTyping, isDeleting ? 50 : 150);

    if (!isDeleting && displayText === fullText) {
      clearTimeout(timer);
      setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && displayText === "") {
      clearTimeout(timer);
      setIsDeleting(false);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      className="relative w-full h-full snap-start shrink-0 flex items-center justify-center px-6 py-12 lg:py-20"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full pb-16 lg:pb-10">
        <motion.div
          className="flex flex-col gap-5 text-center lg:text-left order-1"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.h2
            variants={itemVariants}
            className="text-primary font-mono font-semibold tracking-wider flex items-center justify-center lg:justify-start gap-2 text-sm md:text-base"
          >
            <span className="w-6 md:w-8 h-0.5 bg-primary rounded-full"></span>
            Hello World, I am{" "}
            <span className="ml-1 text-text-main">{displayText}</span>
            <span className="w-0.5 h-4 md:h-5 bg-primary animate-pulse ml-1"></span>
          </motion.h2>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-main leading-tight tracking-tight"
          >
            Full-Stack <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-400">
              Developer.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed mt-2"
          >
            I specialize in crafting elegant, scalable, and user-centric digital
            solutions. With a passion for clean code and innovative design, I
            bridge the gap between ideas and functional realities.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 justify-center lg:justify-start mt-4 lg:mt-6"
          >
            <a
              href="#services"
              className="px-6 py-3 md:px-8 md:py-3 bg-primary text-background font-bold rounded-lg shadow-[0_0_15px_var(--color-primary)] hover:shadow-[0_0_25px_var(--color-primary)] hover:-translate-y-1 transition-all duration-300 text-sm md:text-base"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 md:px-8 md:py-3 bg-transparent border border-border text-text-main font-semibold rounded-lg hover:border-primary hover:text-primary transition-all duration-300 text-sm md:text-base"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative w-full max-w-65 sm:max-w-[320px] lg:max-w-112.5 aspect-square mx-auto order-2 flex items-center justify-center mt-4 lg:mt-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-primary/20 blur-[80px] lg:blur-[100px] rounded-full pointer-events-none" />

          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative w-full h-[80%] bg-surface/40 backdrop-blur-md border border-border/60 rounded-2xl p-5 lg:p-6 shadow-2xl flex flex-col"
          >
            <div className="flex gap-2 mb-5 lg:mb-6">
              <div className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-red-500/80"></div>
              <div className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-green-500/80"></div>
            </div>

            <div className="flex-1 flex flex-col gap-3 lg:gap-4 justify-center">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80%" }}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                className="h-2 lg:h-3 bg-primary/30 rounded-full"
              />
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "60%" }}
                transition={{ duration: 1.5, delay: 1.0, ease: "easeOut" }}
                className="h-2 lg:h-3 bg-text-muted/30 rounded-full"
              />
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "90%" }}
                transition={{ duration: 1.5, delay: 1.2, ease: "easeOut" }}
                className="h-2 lg:h-3 bg-primary/20 rounded-full"
              />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="mt-4 lg:mt-6 font-mono text-xs lg:text-sm text-primary/80 flex items-center gap-2"
            >
              <span>~</span>
              <span>System ready...</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-1.5 h-3 lg:w-2 lg:h-4 bg-primary inline-block"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 z-20"
      >
        <a
          href="#services"
          className="flex flex-col items-center text-text-muted hover:text-primary transition-colors group"
        >
          <span className="text-[10px] lg:text-xs font-mono mb-1 lg:mb-2 tracking-widest uppercase opacity-50 group-hover:opacity-100 transition-opacity">
            Scroll Down
          </span>
          <motion.svg
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-5 h-5 lg:w-6 lg:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </motion.svg>
        </a>
      </motion.div>
    </section>
  );
}
