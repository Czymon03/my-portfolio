// src/sections/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Download, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-5 gap-8 w-full">
        <motion.div className="md:col-span-3 space-y-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Kiel Czymon <span className="text-blue-400">C. Arce</span>
            </h1>
            <div className="text-xl sm:text-2xl text-cyan-300 font-medium">Information Technology Graduate</div>
            <div className="text-base sm:text-lg text-slate-300">Aspiring Software Developer · QA Tester · IT Support</div>
          </div>
          <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
            I build practical software solutions, perform software testing, and create responsive web applications. 
            I'm passionate about solving technical problems and continuously learning new technologies.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 transition"><ArrowRight size={18} /> View Projects</button>
            <button className="bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 transition"><Download size={18} /> Resume</button>
            <button className="border border-slate-600 hover:border-blue-400 text-slate-200 px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 transition"><MessageCircle size={18} /> Contact</button>
          </div>
          <div className="flex space-x-4 pt-3">
            <a href="#" className="text-slate-400 hover:text-blue-400 transition"><Github size={22} /></a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition"><Linkedin size={22} /></a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition"><Mail size={22} /></a>
          </div>
        </motion.div>
        <div className="md:col-span-2 flex items-center justify-center">
          <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 border border-slate-700/50 flex items-center justify-center text-6xl font-light text-slate-400 backdrop-blur-sm shadow-2xl">
            KA
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;