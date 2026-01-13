
import React from 'react';
import { Project } from '../types';
import { ExternalLink } from 'lucide-react';

interface Props {
  project: Project;
}

const ProjectCard: React.FC<Props> = ({ project }) => {
  const handleMoreClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const navbarHeight = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden airbnb-shadow transition-all-300 card-hover border border-gray-100 flex flex-col h-full">
      <div className="aspect-[16/9] overflow-hidden relative">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.isFeatured && (
          <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold shadow-md airbnb-rose uppercase tracking-wider">
            ⭐ Featured
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-black mb-3 group-hover:airbnb-rose transition-colors">
          {project.title}
        </h3>
        <p className="text-[#767676] text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[11px] font-bold bg-gray-100 text-[#484848] px-2.5 py-1 rounded-full uppercase tracking-tight">
              {tag}
            </span>
          ))}
        </div>
        
        <button 
          onClick={handleMoreClick}
          className="flex items-center text-black font-semibold text-sm group-hover:airbnb-rose transition-colors cursor-pointer w-fit"
        >
          <span>En savoir plus</span>
          <ExternalLink size={14} className="ml-1" />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
