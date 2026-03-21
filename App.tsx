
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProjectCard from './components/ProjectCard';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { PROJECTS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        <Hero />

        {/* Enhanced About Section */}
        <About />

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-4 tracking-tight">Projets Sélectionnés</h2>
                <p className="text-lg text-[#767676] max-w-2xl">
                  Découvrez une sélection de mes réalisations les plus marquantes chez Orange CI et dans mes initiatives personnelles.
                </p>
              </div>
              <div className="h-0.5 bg-gray-100 flex-grow mx-8 hidden lg:block"></div>
              <button className="text-black font-bold border-b-2 border-black hover:airbnb-rose hover:border-airbnb-rose transition-all pb-1 whitespace-nowrap">
                Explorer tout le catalogue
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        <Skills />
        
        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-sm text-[#767676]">
          <div className="flex items-center space-x-4">
            <span className="font-semibold text-black">© 2026 Christian NDZUNE TANKEU</span>
            <span>•</span>
            <a href="#" className="hover:underline">Mentions légales</a>
            <span>•</span>
            <a href="#" className="hover:underline">Portfolio</a>
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="https://www.linkedin.com/in/christian-tankeu" target="_blank" rel="noopener noreferrer" className="hover:text-black font-medium transition-colors">LinkedIn</a>
            <a href="https://github.com/christianabakar" target="_blank" rel="noopener noreferrer" className="hover:text-black font-medium transition-colors">GitHub</a>
            <a href="#" className="hover:text-black font-medium transition-colors">Twitter</a>
            <div className="flex items-center space-x-1 cursor-pointer hover:text-black transition-colors">
              <span className="font-bold">FR</span>
              <span className="text-xs">▾</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
