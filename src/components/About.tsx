import React from 'react';

const About: React.FC = () => {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-semibold mb-4 text-white">About</h2>
      <div className="space-y-4 text-[#c9d1d9] leading-relaxed">
       
        <p>
          Currently building full-stack web apps and contributing to open source. 
          My days involve React, Next.js, and convincing myself that TypeScript errors are suggestions, not warnings.
        </p>
        
        <p>
          When not coding, you'll find me watching  reels on instagram, hunting for underrated movies, 
          or debugging at 2 AM wondering why I didn't just use console.log earlier.
        </p>
        
        <p>
          I believe the best way to learn is to build, break things, fix them, and repeat. 
          Always down to collaborate on cool projects or chat about web dev over coffee. 
        </p>
      </div>
    </section>
  );
};

export default About;