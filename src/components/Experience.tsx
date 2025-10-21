import React from 'react';

const Experience: React.FC = () => {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-semibold mb-4 text-white">Experience</h2>
      
      <div className="space-y-8">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-medium text-white">React Developer Intern</h3>
            <span className="text-[#a8b3c1] text-sm">Jul 2025 – Present</span>
          </div>
          <p className="text-[#58a6ff] mb-2">The Entrepreneurship Network (TEN) | Remote</p>
          <ul className="list-disc list-inside space-y-2 text-[#c9d1d9] leading-relaxed">
            <li>Led frontend development, creating responsive and scalable UIs with React.js and Tailwind CSS</li>
            <li>Built and optimized reusable components to enhance performance and overall user experience</li>
            <li>Collaborated in an agile remote team using Git and code reviews to deliver high-quality features</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-medium mb-3 text-white">Open Source Contributions</h3>
          
          <div className="mb-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-medium text-[#58a6ff]">GirlScript Summer of Code 2024</h4>
              <span className="text-[#a8b3c1] text-sm">Oct – Dec 2024</span>
            </div>
            <ul className="list-disc list-inside space-y-2 text-[#c9d1d9] leading-relaxed">
              <li>Contributed to 10+ repositories, merged 100+ PRs improving UI/UX, layouts, responsiveness, and accessibility</li>
              <li>Ranked #41 out of 40,000+ participants</li>
            </ul>
          </div>

          <div>
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-medium text-[#58a6ff]">Hacktoberfest 2024</h4>
              <span className="text-[#a8b3c1] text-sm">Oct – Nov 2024</span>
            </div>
            <ul className="list-disc list-inside space-y-2 text-[#c9d1d9] leading-relaxed">
              <li>Merged 4+ PRs enhancing interactive UI components (buttons, navbars, hero sections)</li>
              <li>Collaborated via GitHub issues, PR reviews, and community discussions</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;