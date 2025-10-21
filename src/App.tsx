 
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import GithubStats from './components/GithubStats';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black text-[#e6e6e6] min-h-screen">
      <main className="max-w-2xl mx-auto px-6 py-20">
        <Hero />
        <About />
        <Experience />
        <GithubStats />
        <Projects />
        <Skills />
        <Footer />
      </main>
    </div>
  );
}

export default App;