// src/sections/Contact.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Github, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold mb-8 inline-block border-b-2 border-blue-500 pb-1">Contact</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass p-6 rounded-2xl border border-slate-700/40 space-y-4">
            <div className="flex items-center gap-3"><MapPin className="text-blue-400" size={18} /><span>Valenzuela City, Metro Manila</span></div>
            <div className="flex items-center gap-3"><Mail className="text-blue-400" size={18} /><a href="mailto:arceczymonkiel@gmail.com" className="hover:text-blue-300">arceczymonkiel@gmail.com</a></div>
            <div className="flex items-center gap-3"><Phone className="text-blue-400" size={18} /><span>0945-507-5649</span></div>
            <div className="flex items-center gap-3"><Github className="text-blue-400" size={18} /><a href="#" className="hover:text-blue-300">github.com/Czymon03</a></div>
            <div className="flex items-center gap-3"><Linkedin className="text-blue-400" size={18} /><a href="#" className="hover:text-blue-300">linkedin.com/in/kiel-czymon-arce</a></div>
          </div>
          <div className="glass p-6 rounded-2xl border border-slate-700/40">
            <h3 className="text-lg font-semibold mb-4">Send a message</h3>
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="Your name" className="w-full bg-slate-800/70 border border-slate-700/50 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 transition" />
              <input type="email" placeholder="Email" className="w-full bg-slate-800/70 border border-slate-700/50 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 transition" />
              <textarea rows="4" placeholder="Message" className="w-full bg-slate-800/70 border border-slate-700/50 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 transition"></textarea>
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition">Send</button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;