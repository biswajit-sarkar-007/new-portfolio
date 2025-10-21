import React from 'react';
import image from '../data/biswa007.jpg'
const Hero: React.FC = () => {
  return (
    <section className="mb-16">
      <div className="flex items-start gap-6">
        <img 
          src={image} 
          alt="Biswajit Sarkar" 
          className="w-24 h-24 rounded-full object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold mb-1">Biswajit Sarkar</h1>
          <p className="text-[#a8b3c1] mb-4">a 19, cracked engineer.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;