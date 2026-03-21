import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../constants';
import { SkillCategory } from '../types';
import { CheckCircle2, ChevronRight, X, Info, Code, Users, Lightbulb } from 'lucide-react';

const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | null>(null);

  const openModal = (category: SkillCategory) => {
    setSelectedCategory(category);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedCategory(null);
    document.body.style.overflow = 'unset';
  };

  const getDetailIcon = (detail: string) => {
    if (detail.startsWith('TECHNIQUE')) return <Code size={14} className="text-[#00A699]" />;
    if (detail.startsWith('MANAGEMENT')) return <Users size={14} className="text-airbnb-rose" />;
    if (detail.startsWith('SOFT SKILLS')) return <Lightbulb size={14} className="text-yellow-500" />;
    return <CheckCircle2 size={14} className="text-[#00A699]" />;
  };

  return (
    <section id="skills" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4 tracking-tight">
            Expertise & Competences Strategiques
          </h2>
          <p className="text-[#767676] max-w-3xl text-lg mb-6">
            Un profil equilibre combinant maitrise technique approfondie et leadership strategique, 
            forge sur plus de 11 ans d'experience dont 7+ ans en pilotage de projets complexes et transformation digitale.
          </p>
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <Code size={18} className="text-[#00A699]" />
              <span className="text-sm font-medium text-[#484848]">50% Technique</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={18} className="text-airbnb-rose" />
              <span className="text-sm font-medium text-[#484848]">50% Management</span>
            </div>
          </div>
          <div className="w-16 h-1.5 bg-airbnb-rose rounded-full mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.title} className="bg-white p-6 rounded-2xl border border-gray-100 airbnb-shadow hover:border-airbnb-rose/30 transition-all duration-300 flex flex-col group">
              <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-6 flex items-center">
                <span className="w-1.5 h-1.5 bg-airbnb-rose rounded-full mr-2"></span>
                {cat.title}
              </h3>
              <div className="space-y-3 mb-6 flex-grow">
                {cat.skills.slice(0, 4).map((skill) => (
                  <div key={skill} className="flex items-center text-[#484848]">
                    <CheckCircle2 size={14} className="text-[#00A699] mr-3 opacity-60" />
                    <span className="text-sm font-medium">{skill}</span>
                  </div>
                ))}
                {cat.skills.length > 4 && (
                  <p className="text-[10px] text-[#767676] italic font-medium ml-6">+ {cat.skills.length - 4} autres competences...</p>
                )}
              </div>
              
              <button 
                onClick={() => openModal(cat)}
                className="mt-auto flex items-center text-black font-bold text-xs hover:text-airbnb-rose transition-colors pt-4 border-t border-gray-50"
              >
                <span>Details complets</span>
                <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Enhanced Highlight Banner */}
        <div className="mt-16 p-8 rounded-3xl airbnb-shadow" style={{ background: 'linear-gradient(135deg, #FF385C, #dc2626)' }}>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 text-white">
                <h4 className="text-2xl font-bold mb-3">Pret pour la Direction Technique ou Programme ?</h4>
                <p className="text-white/90 leading-relaxed">
                  Profil unique combinant plus de 11 ans d'experience dont 7+ ans en gestion de projets, certifications internationales (PMP, AWS),
                  et expertise equilibree 50% technique / 50% management. Capable de piloter des transformations
                  digitales complexes avec vision strategique et excellence operationnelle.
                </p>
              </div>
              <div className="flex space-x-6">
                <div className="text-center">
                  <p className="text-3xl font-black text-white">{'>'}1M€</p>
                  <p className="text-xs font-bold text-white/80 uppercase">Budget Annuel</p>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <p className="text-3xl font-black text-white">-17%</p>
                  <p className="text-xs font-bold text-white/80 uppercase">Reduction Opex</p>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <p className="text-3xl font-black text-white">300+</p>
                  <p className="text-xs font-bold text-white/80 uppercase">Indicateurs</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 flex items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <Code size={16} className="text-[#00A699]" />
            <span className="text-[#767676]">Competences Techniques</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} className="text-airbnb-rose" />
            <span className="text-[#767676]">Competences Management</span>
          </div>
          <div className="flex items-center gap-2">
            <Lightbulb size={16} className="text-yellow-500" />
            <span className="text-[#767676]">Soft Skills</span>
          </div>
        </div>
      </div>

      {/* Skills Detail Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="bg-airbnb-rose p-8 text-white relative">
              <button 
                onClick={closeModal}
                className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold mb-2">{selectedCategory.title}</h3>
              <p className="text-white/80 text-sm font-medium uppercase tracking-widest">
                Details Expertise - Mix Technique & Management
              </p>
            </div>
            
            <div className="p-8 max-h-[70vh] overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <h4 className="flex items-center text-black font-bold mb-4">
                    <Info size={18} className="text-airbnb-rose mr-2" />
                    Specialisations & Realisations
                  </h4>
                  <ul className="space-y-4">
                    {(selectedCategory.details || selectedCategory.skills).map((item, idx) => (
                      <li key={idx} className="flex items-start bg-gray-50 p-4 rounded-2xl border border-gray-100">
                        <div className="mr-3 mt-1">
                          {getDetailIcon(item)}
                        </div>
                        <span className="text-[#484848] text-sm leading-relaxed font-medium">
                          {item.replace(/^(TECHNIQUE|MANAGEMENT|SOFT SKILLS) : /, '')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <button 
                onClick={closeModal}
                className="w-full mt-8 bg-black text-white py-4 rounded-xl font-bold hover:opacity-90 transition-opacity"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Skills;
