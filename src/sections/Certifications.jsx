// src/sections/Certifications.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certs = [
  { title: 'Cisco Networking Academy – Introduction to Cybersecurity (2026)', file: 'intro-cybersec.pdf' },
  { title: 'Anthropic AI Fluency – AI Capabilities & Limitations (2026)', file: 'ai-fluency.pdf' },
  { title: 'Oracle Java Fundamentals (2023)', file: 'java-funds.pdf' },
  { title: 'Linux Professional Institute – Systems Administration: Linux-Based (2023)', file: 'sys-ad-cert.pdf' }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold mb-8 inline-block border-b-2 border-blue-500 pb-1">Certifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certs.map((cert, i) => (
            <div key={i} className="glass p-4 rounded-xl border border-slate-700/40 flex items-center gap-3 hover:border-blue-500/40 transition">
              <Award className="text-blue-400" size={18} />
              <a href={`/${cert.file}`} target="_blank" rel="noreferrer" className="text-sm text-slate-200 hover:text-blue-300">{cert.title}</a>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;