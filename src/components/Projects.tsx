 

import React from 'react';
import { projects } from '../data/projects';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-semibold mb-4 text-white">Projects</h2>
      
      <div className="space-y-8">
        {projects.map((project, index) => (
          <div key={index} className="group">
            <h3 className="text-xl font-medium mb-2 text-white">{project.title}</h3>
            
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-3">
              {project.techStack.map((tech, index) => (
                <span 
                  key={index}
                  className="text-xs px-2 py-1 bg-[#21262d] text-[#58a6ff] rounded border border-[#30363d] hover:border-[#58a6ff] hover:shadow-lg hover:shadow-[#58a6ff]/20 transition-all duration-300 cursor-default hover:-translate-y-1"
                  style={{
                    animation: `float ${3 + index * 0.2}s ease-in-out infinite`,
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
            
            {/* Description */}
            <p className="text-[#c9d1d9] mb-3 leading-relaxed">{project.description}</p>
            
            {/* Highlights */}
            {project.highlights && (
              <ul className="list-disc list-inside mb-3 text-[#c9d1d9] text-sm space-y-1">
                {project.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            )}
            
            {/* Links */}
            <div className="flex gap-4 text-sm">
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#a8b3c1] hover:text-[#58a6ff] flex items-center gap-1 transition-colors"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              
              {project.demo && (
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#a8b3c1] hover:text-[#58a6ff] flex items-center gap-1 transition-colors"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .group span:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Projects;