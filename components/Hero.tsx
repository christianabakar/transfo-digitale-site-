
import React from 'react';
import { Briefcase, MapPin, Award, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="pt-32 pb-20 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full text-sm font-medium text-[#767676]">
            <Briefcase size={16} className="airbnb-rose" />
            <span>Senior Project Manager | Digital Transformation (Data & IA)</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-black leading-tight">
            Data Project Lead & <br />
            <span className="airbnb-rose">AI Strategist</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#767676] max-w-xl leading-relaxed">
            Leader de la transformation digitale avec <span className="font-semibold text-black">plus de 7 ans d'expérience</span> dans le pilotage de portefeuilles de projets stratégiques ({'>'}1M€). Double expertise managériale et technique en <span className="font-semibold text-black">Big Data, IA et Cloud (AWS)</span>, dédiée à la création de valeur et à l'optimisation de la performance opérationnelle.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="#projects" 
              onClick={scrollToProjects}
              className="bg-airbnb-rose text-white px-8 py-4 rounded-xl font-bold text-center flex items-center justify-center space-x-2 card-hover transition-all"
            >
              <span>Voir mes projets</span>
              <ArrowRight size={20} />
            </a>
            <a 
              href="#contact" 
              onClick={scrollToContact}
              className="border-2 border-gray-200 text-black px-8 py-4 rounded-xl font-bold text-center hover:border-black transition-all"
            >
              Me contacter
            </a>
          </div>

          <div className="flex items-center space-x-4 text-[#767676]">
            <div className="flex items-center space-x-1">
              <MapPin size={18} />
              <span>Abidjan, Côte d'Ivoire</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
            <div className="flex items-center space-x-1">
              <Award size={18} />
              <span>PMP®, PMI-ACP®, PSM®</span>
            </div>
          </div>
        </div>

        {/* Right Side - Visuals */}
        <div className="relative">
          <div className="relative z-10 w-full max-w-md mx-auto aspect-square rounded-full border-8 border-gray-50 overflow-hidden shadow-2xl">
            <img 
              src="/profile.jpeg" 
              alt="Christian NDZUNE" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Floating Stats */}
          <div className="absolute top-0 right-0 z-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 card-hover hidden md:block">
            <p className="text-xs text-[#767676] font-medium uppercase tracking-wider">Expertise</p>
            <p className="text-xl font-bold text-black">7+ Ans Exp.</p>
          </div>
          
          <div className="absolute bottom-10 -left-4 z-20 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 card-hover hidden md:block">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-airbnb-rose/10 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-airbnb-rose rounded-full"></div>
              </div>
              <div>
                <p className="text-xs text-[#767676] font-medium">Projets Stratégiques</p>
                <p className="text-xl font-bold text-black">+20 Réalisations</p>
              </div>
            </div>
          </div>

          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#FF385C10] to-transparent rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
