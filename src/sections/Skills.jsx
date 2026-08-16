// src/sections/Skills.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Wrench, Bug, Users } from 'lucide-react';

const skillCategories = [
  { title: 'Programming Languages', icon: <Code size={20} />, skills: ['Java', 'Python', 'C#', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Tools & Platforms', icon: <Wrench size={20} />, skills: ['Git', 'GitHub', 'Firebase', 'Figma', 'VS Code', 'Visual Studio'] },
  { title: 'Technical Areas', icon: <Bug size={20} />, skills: ['QA Testing', 'Debugging', 'Responsive Web Design', 'UI Prototyping', 'Technical Documentation'] },
  { title: 'Soft Skills', icon: <Users size={20} />, skills: ['Problem Solving', 'Adaptability', 'Attention to Detail', 'Team Collaboration'] }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold mb-8 inline-block border-b-2 border-blue-500 pb-1">Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="glass p-5 rounded-xl border border-slate-700/40 hover:border-blue-500/40 transition-all hover:shadow-lg hover:shadow-blue-500/5">
              <div className="flex items-center gap-2 text-blue-400 mb-3">
                {cat.icon} <h3 className="text-lg font-semibold text-slate-100">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span key={skill} className="bg-slate-800/60 text-slate-200 text-xs px-3 py-1 rounded-full border border-slate-700/50">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;