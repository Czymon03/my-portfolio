// src/sections/Experience.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold mb-8 inline-block border-b-2 border-blue-500 pb-1">Experience</h2>
        <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-700/40 max-w-3xl">
          <div className="flex items-start gap-4">
            <Briefcase className="text-blue-400 mt-1" size={24} />
            <div>
              <h3 className="text-xl font-semibold">GSIS Remittance System Internship</h3>
              <p className="text-cyan-300">Schools Division Office of Quezon City</p>
              <p className="text-slate-400 text-sm">January 2026 – May 2026</p>
              <ul className="mt-3 space-y-1 text-slate-300 text-sm list-disc list-inside">
                <li>Front-end improvements</li><li>Responsive layouts</li><li>QA Testing</li><li>Debugging</li><li>Team collaboration</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;