"use client";

import { motion, Variants } from "framer-motion";

const services = [
  {
    title: "Full-Stack Development",
    description:
      "Deliver scalable, high-performance web applications utilizing modern frameworks like Next.js and React. Prioritize intuitive user experiences while adhering to clean, maintainable code architecture.",
    icon: "💻",
  },
  {
    title: "Backend Engineering",
    description:
      "Design and implement robust server-side solutions emphasizing efficiency and reliability. Skilled in developing secured APIs and managing database systems, primarily focusing on SQLite.",
    icon: "⚙️",
  },
  {
    title: "3D Modeling & Art",
    description:
      "Create distinctive 3D characters and environmental assets using industry-standard software such as Blender. Optimized for seamless integration into game engines or various digital media platforms.",
    icon: "🎨",
  },
  {
    title: "Software Engineering",
    description:
      "Architect and develop memory-safe, high-performance systems utilizing the Rust programming language. Capable of engineering complex logic while ensuring rigorous operational stability.",
    icon: "🦀",
  },
  {
    title: "Cybersecurity & Server Protection",
    description:
      "Specialize in securing multiplayer frameworks, specifically MTA-SA and FiveM. Proficient in patching vulnerabilities, mitigating exploits, and implementing robust anti-cheat measures.",
    icon: "🛡️",
  },
  {
    title: "UI/UX & Interface Design",
    description:
      "Design aesthetically pleasing and highly functional user interfaces. Focus on bridging the gap between complex system functionalities and accessible, user-centric visual designs.",
    icon: "✨",
  },
];

export default function Services() {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section
      id="services"
      className="w-full min-h-screen snap-start shrink-0 flex items-center justify-center border-t border-border bg-surface/10 px-6 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mb-12 text-center lg:text-left"
        >
          <h2 className="text-primary font-mono font-semibold tracking-widest uppercase mb-2">
            Services
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-text-main">
            My Areas of Expertise.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-surface/40 backdrop-blur-sm border border-border/50 p-8 rounded-2xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(90,123,252,0.15)] overflow-hidden flex flex-col h-full"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />

              <div className="relative z-10 flex flex-col grow">
                <div className="text-4xl mb-6 bg-background w-14 h-14 flex items-center justify-center rounded-xl border border-border group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                <p className="text-text-muted leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>

              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-transparent group-hover:border-primary/30 rounded-tr-2xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
