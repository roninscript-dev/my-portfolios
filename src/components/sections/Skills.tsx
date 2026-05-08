"use client";

import { motion, Variants } from "framer-motion";

const skillCategories = [
  {
    category: "Languages & Core",
    skills: [
      "Rust",
      "TypeScript",
      "JavaScript",
      "SQL",
      "HTML/CSS",
      "GD Script",
      "Python",
      "Lua",
    ],
  },
  {
    category: "Frameworks & Tools",
    skills: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Git / GitHub",
      "Figma",
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Microsoft Office",
    ],
  },
  {
    category: "Game Dev & Security",
    skills: [
      "MTA-SA Scripting",
      "FiveM Development",
      "Server Protection",
      "Anti-Cheat Systems",
    ],
  },
  {
    category: "3D & Design",
    skills: [
      "Blender",
      "VRoid Studio",
      "UI/UX Design",
      "3D Asset Optimization",
    ],
  },
];

export default function Skills() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="skills"
      className="w-full min-h-screen snap-start shrink-0 flex items-center justify-center border-t border-border bg-background px-6 py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center lg:text-left"
        >
          <h2 className="text-primary font-mono font-semibold tracking-widest uppercase mb-2">
            Expertise
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-text-main">
            Technical Proficiency.
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {skillCategories.map((group) => (
            <motion.div
              key={group.category}
              variants={itemVariants}
              className="bg-surface/30 backdrop-blur-sm border border-border/50 p-8 rounded-2xl"
            >
              <h4 className="text-primary font-bold mb-6 tracking-wide text-lg border-b border-border/50 pb-2 inline-block">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(90, 123, 252, 0.2)",
                      borderColor: "var(--color-primary)",
                    }}
                    className="px-4 py-2 bg-background border border-border text-text-muted rounded-lg text-sm font-medium transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
