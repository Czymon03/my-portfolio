// src/sections/About.jsx
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold mb-6 inline-block border-b-2 border-blue-500 pb-1">About Me</h2>
        <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-700/40 max-w-3xl">
          <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
            Bachelor of Science in Information Technology graduate with experience in software development, QA testing, debugging, 
            responsive web development, UI prototyping, and technical documentation through internship and academic projects. 
            Passionate about building reliable software and continuously improving technical skills.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;