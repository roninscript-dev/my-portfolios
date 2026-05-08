"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "311ad360-d3ff-404a-9011-a702d1e7b54c",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen snap-start shrink-0 flex items-center justify-center border-t border-border bg-surface/20 px-6 py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mb-12 text-center lg:text-left"
        >
          <h2 className="text-primary font-mono font-semibold tracking-widest uppercase mb-2">
            Contact
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-text-main">
            Let's Work Together.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6"
          >
            <a
              href="mailto:roninscript.dev@gmail.com"
              className="flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-surface/40 border border-border/50 flex items-center justify-center text-text-main group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
                  Email
                </h4>
                <p className="text-text-main text-sm font-medium group-hover:text-primary transition-colors">
                  roninscript.dev@gmail.com
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-xl bg-surface/40 border border-border/50 flex items-center justify-center text-text-main group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
                  Phone
                </h4>
                <p className="text-text-main text-sm font-medium">
                  +66 99 549 0585
                </p>
              </div>
            </div>

            <a
              href="https://linkedin.com/in/warit-thonglueang-556a66408"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-surface/40 border border-border/50 flex items-center justify-center text-text-main group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
                  LinkedIn
                </h4>
                <p className="text-text-main text-sm font-medium group-hover:text-primary transition-colors">
                  warit-thonglueang-556a66408
                </p>
              </div>
            </a>

            <a
              href="https://fiverr.com/roninscript_dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-surface/40 border border-border/50 flex items-center justify-center text-text-main group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                <span className="font-bold text-sm">fi.</span>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
                  Fiverr
                </h4>
                <p className="text-text-main text-sm font-medium group-hover:text-primary transition-colors">
                  @roninscript_dev
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-xl bg-surface/40 border border-border/50 flex items-center justify-center text-text-main group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.419 0 1.334-.947 2.419-2.156 2.419zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.419 0 1.334-.946 2.419-2.157 2.419z" />
                </svg>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
                  Discord
                </h4>
                <p className="text-text-main text-sm font-medium">ronin.4932</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="bg-surface/30 backdrop-blur-sm border border-border/50 p-8 rounded-2xl shadow-xl"
          >
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="name"
                    className="text-xs font-bold text-text-muted uppercase tracking-wider"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full bg-background/50 border border-border/50 rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/70 transition-all placeholder:text-text-muted/30 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="email"
                    className="text-xs font-bold text-text-muted uppercase tracking-wider"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Enter your email"
                    className="w-full bg-background/50 border border-border/50 rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/70 transition-all placeholder:text-text-muted/30 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-xs font-bold text-text-muted uppercase tracking-wider"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project..."
                  className="w-full bg-background/50 border border-border/50 rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/70 transition-all resize-none placeholder:text-text-muted/30 text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className={`w-full font-bold text-base rounded-lg py-4 mt-2 transition-all duration-300 ${
                  status === "loading"
                    ? "bg-primary/50 text-white cursor-not-allowed"
                    : status === "success"
                      ? "bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.5)]"
                      : status === "error"
                        ? "bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                        : "bg-primary text-background shadow-[0_0_15px_var(--color-primary)] hover:shadow-[0_0_25px_var(--color-primary)] hover:-translate-y-1"
                }`}
              >
                {status === "loading"
                  ? "Sending..."
                  : status === "success"
                    ? "Message Sent!"
                    : status === "error"
                      ? "Failed to Send"
                      : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
