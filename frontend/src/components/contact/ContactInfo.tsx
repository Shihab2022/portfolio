/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { FiGlobe } from "react-icons/fi";
import { ContactCard } from "./ContactCard";
import { contactConfig } from "@/src/data/contact";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export const ContactInfo = () => {
  const { cards, languages } = contactConfig;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="space-y-4 w-full"
    >
      {cards.map((card) => (
        <motion.div key={card.id} variants={itemVariants}>
          <ContactCard {...card} icon={card.icon as any} />
        </motion.div>
      ))}

      {languages && languages.length > 0 && (
        <motion.div
          variants={itemVariants}
          className="flex items-start gap-4 p-4 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/2"
        >
          <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-2xl bg-linear-to-br from-indigo-500 to-cyan-500 p-2.5 text-white">
            <FiGlobe className="w-full h-full text-white" />
          </div>
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Languages
            </span>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span
                  key={lang.name}
                  className="text-xs text-slate-200 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800"
                >
                  <span className="font-semibold">{lang.name}</span>
                  <span className="text-slate-400"> — {lang.proficiency}</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
