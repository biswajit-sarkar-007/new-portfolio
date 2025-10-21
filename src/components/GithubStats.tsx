import React from 'react';

const GithubStats: React.FC = () => {
  const username = 'biswajit-sarkar-007';
  // Always fetch fresh image on component mount
  const timestamp = Date.now();
  console.log(timestamp);
  

  return (
    <section className="mb-16">
      <h2 className="text-3xl font-semibold mb-4 text-white">GitHub</h2>
      <div>
        <img
          src={`https://ghchart.rshah.org/3fb950/${username}?v=${timestamp}`}
          alt="GitHub Contribution Graph"
          className="w-full max-w-lg mb-4"
        /> 
       
      </div>
    </section>
  );
};

export default GithubStats;