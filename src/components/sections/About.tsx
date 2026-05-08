"use client";

import { motion, Variants } from "framer-motion";

export default function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const fadeInUpVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const photoVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="w-full min-h-screen snap-start shrink-0 flex items-center justify-center border-t border-border bg-background px-6 py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mb-16 text-center lg:text-left"
        >
          <h2 className="text-primary font-mono font-semibold tracking-widest uppercase mb-2">
            About
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-text-main">
            Get to Know Me.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-center">
          <motion.div
            variants={photoVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex items-center justify-center relative"
          >
            <div className="relative aspect-3/4 w-[85%] sm:w-[75%] md:w-full overflow-hidden rounded-2xl group border border-border/50 p-1">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-150%] opacity-80 bg-[conic-gradient(from_0deg,transparent_0%,var(--color-primary)_20%,transparent_40%,transparent_100%)] z-0"
              />

              <div className="relative w-full h-full bg-surface/95 backdrop-blur-sm rounded-2xl p-3 z-10 flex flex-col justify-center items-center overflow-hidden">
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full pointer-events-none group-hover:opacity-70 transition-opacity duration-500 z-0"
                />

                <div className="w-full h-full bg-surface/30 rounded-xl overflow-hidden relative border border-border/50 z-10">
                  <img
                    src="/my-portfolios/assets/profile.webp"
                    alt="Profile"
                    className="w-full h-full object-cover rounded-xl"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col gap-6 text-text-muted leading-relaxed text-base md:text-lg"
          >
            <motion.p variants={fadeInUpVariants}>
              My journey in technology is driven by a deep desire to translate
              complex, functional requirements into seamless, intuitive digital
              experiences.
            </motion.p>
            <motion.p variants={fadeInUpVariants}>
              Equipped with a versatile skill set that spans modern Full-Stack
              Web Development, performance-critical Backend Engineering, and
              immersive 3D Visualization, I thrive on engineering elegant
              solutions. Whether utilizing Next.js for efficient interfaces or
              optimizing backend logic in Rust, my focus remains constant:
              delivering impactful, high-quality software.
            </motion.p>
            <motion.p
              variants={fadeInUpVariants}
              className="font-medium text-text-main"
            >
              I prioritize clean, maintainable architecture and innovative
              design, irrespective of the platform. Driven by constant learning,
              I strive to create solutions that bridge technical ingenuity and
              aesthetic vision.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
