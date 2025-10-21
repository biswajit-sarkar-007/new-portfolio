import React from 'react';
import { skillCategories } from '../data/skills';

const Skills: React.FC = () => {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-semibold mb-6 text-white">Skills</h2>
      
      <div className="space-y-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category">
            <h3 className="text-xl font-medium mb-4 text-[#58a6ff]">
              {category.category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, skillIndex) => (
                <span 
                  key={skillIndex}
                  className="skill-badge px-4 py-2 bg-[#161b22] border border-[#30363d] text-[#c9d1d9] rounded-lg text-sm font-medium hover:border-[#58a6ff] hover:text-[#58a6ff] hover:shadow-lg hover:shadow-[#58a6ff]/20 transition-all duration-300 cursor-default hover:-translate-y-1"
                  style={{
                    animation: `float ${3 + skillIndex * 0.2}s ease-in-out infinite`,
                    animationDelay: `${skillIndex * 0.1}s`
                  }}
                >
                  {skill}
                </span>
              ))}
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

        .skill-badge:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Skills;