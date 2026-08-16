// src/sections/Certifications.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certs = [
  'Cisco Networking Academy – Introduction to Cybersecurity (2026)',
  'Anthropic AI Fluency – AI Capabilities & Limitations (2026)',
  'Oracle Java Fundamentals (2023)',
  'Linux Professional Institute – Systems Administration: Linux-Based (2023)'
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
              <span className="text-sm text-slate-200">{cert}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;