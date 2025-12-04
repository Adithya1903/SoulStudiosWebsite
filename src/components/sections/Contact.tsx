"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <Section id="contact" className="py-32 md:py-48">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left - Heading */}
        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-soul-muted">
            Get in Touch
          </span>

          <h2 className="mt-6 text-display-md font-bold tracking-tight text-soul-light">
            Ready to create
            <br />
            <span className="text-gradient">something?</span>
          </h2>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-soul-muted">
            Whether you&apos;re looking to launch a viral campaign, need premium VFX,
            or want to transform your brand&apos;s digital presence — we&apos;re here.
          </p>

          <div className="mt-12 space-y-6">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-wider text-soul-muted">
                Email
              </div>
              <a
                href="mailto:hello@soulstudios.co"
                className="mt-2 block text-lg text-soul-light transition-colors hover:text-purple-400"
              >
                hello@soulstudios.co
              </a>
            </div>

            <div>
              <div className="font-mono-tech text-xs uppercase tracking-wider text-soul-muted">
                Location
              </div>
              <p className="mt-2 text-lg text-soul-light">
                Los Angeles, CA
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right - Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="font-mono-tech mb-2 block text-xs uppercase tracking-wider text-soul-muted">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full border-b border-white/10 bg-transparent py-3 text-soul-light outline-none transition-colors focus:border-purple-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="font-mono-tech mb-2 block text-xs uppercase tracking-wider text-soul-muted">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full border-b border-white/10 bg-transparent py-3 text-soul-light outline-none transition-colors focus:border-purple-500"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div>
              <label className="font-mono-tech mb-2 block text-xs uppercase tracking-wider text-soul-muted">
                Company
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                className="w-full border-b border-white/10 bg-transparent py-3 text-soul-light outline-none transition-colors focus:border-purple-500"
                placeholder="Your Company"
              />
            </div>

            <div>
              <label className="font-mono-tech mb-2 block text-xs uppercase tracking-wider text-soul-muted">
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={4}
                className="w-full resize-none border-b border-white/10 bg-transparent py-3 text-soul-light outline-none transition-colors focus:border-purple-500"
                placeholder="Tell us about your project..."
              />
            </div>

            <div className="pt-6">
              <MagneticButton>Send Message</MagneticButton>
            </div>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}



