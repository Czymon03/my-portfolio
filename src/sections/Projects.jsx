// src/sections/Projects.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

const projects = [
  {
    title: 'GSIS Remittance System',
    subtitle: 'Internship Project',
    desc: 'Improved front-end functionality and responsive layouts to enhance usability across devices. Performed QA testing and debugging to identify interface and workflow issues before deployment. Collaborated with team members to validate system functionality and improve navigation.',
    tags: ['HTML', 'CSS', 'JavaScript', 'QA Testing', 'Debugging'],
    img: '🏛️',
    github: '#',
    demo: '#'
  },
  {
    title: 'SignMaster',
    subtitle: 'Firebase & QA',
    desc: 'Implemented Firebase for user data handling. Conducted functional and usability testing. Assisted with technical documentation and explored AWS deployment workflows.',
    tags: ['Firebase', 'QA Testing', 'Documentation', 'AWS'],
    img: '✍️',
    github: '#',
    demo: null
  },
  {
    title: 'ParkHub',
    subtitle: 'UI/UX & QA',
    desc: 'Designed UI mockups in Figma and executed QA testing to validate application functionality and improve user experience.',
    tags: ['Figma', 'UI Design', 'QA Testing'],
    img: '🅿️',
    github: '#',
    demo: null
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold mb-8 inline-block border-b-2 border-blue-500 pb-1">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="glass p-5 rounded-xl border border-slate-700/40 hover:border-blue-500/40 transition-all flex flex-col">
              <div className="text-5xl mb-2">{proj.img}</div>
              <h3 className="text-xl font-semibold text-slate-100">{proj.title}</h3>
              <p className="text-cyan-300 text-sm mb-2">{proj.subtitle}</p>
              <p className="text-slate-300 text-sm flex-1 mb-3">{proj.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {proj.tags.map(tag => <span key={tag} className="bg-slate-800/60 text-xs px-2 py-1 rounded-full border border-slate-700/50 text-slate-300">{tag}</span>)}
              </div>
              <div className="flex gap-3 mt-auto">
                <button className="bg-slate-800 hover:bg-slate-700 p-2 rounded-lg transition"><Github size={18} /></button>
                <button className={`p-2 rounded-lg transition ${proj.demo ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-700/30 cursor-not-allowed opacity-50'}`} disabled={!proj.demo}><ExternalLink size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;