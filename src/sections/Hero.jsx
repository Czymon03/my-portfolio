// src/sections/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-5 gap-8 w-full">
        <motion.div className="md:col-span-3 space-y-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Kiel Czymon <span className="text--400">C. Arce</span>
            </h1>
            <div className="text-xl sm:text-2xl text-cyan-300 font-medium">Information Technology Graduate</div>
            <div className="text-base sm:text-lg text-slate-300">Aspiring Software Developer · QA Tester · IT Support</div>
          </div>
          <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
            I build practical software solutions, perform software testing, and create responsive web applications. 
            I'm passionate about solving technical problems and continuously learning new technologies.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="/arce-resume.pdf" target="_blank" rel="noreferrer" className="inline-flex bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium items-center gap-2 transition"><Download size={18} /> Resume</a>
          </div>
          <div className="flex space-x-4 pt-3">
            <a href="https://github.com/Czymon03" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-400 transition"><Github size={22} /></a>
            <a href="https://www.linkedin.com/in/kiel-czymon-arce/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-400 transition"><Linkedin size={22} /></a>
          </div>
        </motion.div>
        <div className="md:col-span-2 flex items-center justify-center">
          <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full border-2 border-slate-700/50 overflow-hidden bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 flex items-center justify-center backdrop-blur-sm shadow-2xl">
            <img src="/my-pic.jpg" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="sr-only" aria-live="polite">Place your image at public/profile.jpg to display here. Alternatively put the file in src/assets/ and import it into this component.</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;