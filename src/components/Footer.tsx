import React from 'react';
import { Github, Linkedin, Mail, X } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-32 pt-12 pb-2 border-t border-[#30363d]">
      {/* Social Links */}
      <div className="flex justify-center gap-6 mb-8">
        <a 
          href="https://github.com/biswajit-sarkar-007" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative p-3 rounded-lg bg-[#161b22] border border-[#30363d] text-[#a8b3c1] hover:text-white hover:border-[#58a6ff] transition-all duration-300 hover:shadow-lg hover:shadow-[#58a6ff]/20 hover:-translate-y-1"
          aria-label="GitHub"
        >
          <Github size={20} className="transition-transform group-hover:scale-110" />
        </a>
        <a 
          href="https://www.linkedin.com/in/biswajit007/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative p-3 rounded-lg bg-[#161b22] border border-[#30363d] text-[#a8b3c1] hover:text-white hover:border-[#58a6ff] transition-all duration-300 hover:shadow-lg hover:shadow-[#58a6ff]/20 hover:-translate-y-1"
          aria-label="LinkedIn"
        >
          <Linkedin size={20} className="transition-transform group-hover:scale-110" />
        </a>
        <a 
          href="https://x.com/biswa_sarkar007" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative p-3 rounded-lg bg-[#161b22] border border-[#30363d] text-[#a8b3c1] hover:text-white hover:border-[#58a6ff] transition-all duration-300 hover:shadow-lg hover:shadow-[#58a6ff]/20 hover:-translate-y-1"
          aria-label="X (Twitter)"
        >
          <X size={20} className="transition-transform group-hover:scale-110" />
        </a>
        <a 
          href="mailto:biswajitsarkar0485@gmail.com"
          className="group relative p-3 rounded-lg bg-[#161b22] border border-[#30363d] text-[#a8b3c1] hover:text-white hover:border-[#58a6ff] transition-all duration-300 hover:shadow-lg hover:shadow-[#58a6ff]/20 hover:-translate-y-1"
          aria-label="Email"
        >
          <Mail size={20} className="transition-transform group-hover:scale-110" />
        </a>
      </div>

      {/* Copyright */}
      <div className="text-center space-y-2">
        <p className="text-[#a8b3c1] text-sm">
          © 2005 Biswajit Sarkar
        </p>
     
      </div>
    </footer>
  );
};

export default Footer;
