// src/sections/Education.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold mb-8 inline-block border-b-2 border-blue-500 pb-1">Education</h2>
        <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-700/40 max-w-3xl">
          <div className="flex items-start gap-4">
            <GraduationCap className="text-blue-400 mt-1" size={24} />
            <div>
              <h3 className="text-xl font-semibold">Bachelor of Science in Information Technology</h3>
              <p className="text-cyan-300">STI College Caloocan</p>
              <p className="text-slate-400 text-sm">September 2022 – July 2026</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;