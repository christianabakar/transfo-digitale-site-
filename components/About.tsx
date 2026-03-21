
import React from 'react';
import { GraduationCap, Award, ShieldCheck, Target, Zap, Briefcase, ChevronRight } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Career Timeline */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 tracking-tight">Expertise & Parcours</h2>
              <div className="prose prose-lg text-[#484848] max-w-none mb-10">
                <p>
                  Avec <strong>plus de 11 ans d'expérience</strong> dont <strong>7+ ans en gestion de projets</strong> stratégiques ({'>'}1M€), j'ai développé une double expertise managériale et technique en <strong>Big Data, IA et Cloud (AWS)</strong>, dédiée à la création de valeur et à l'optimisation de la <strong>performance opérationnelle</strong> (réduction des Opex de 17%).
                </p>
              </div>

              {/* Experience Timeline */}
              <div className="space-y-8">
                {EXPERIENCES.map((exp, idx) => (
                  <div key={idx} className="relative pl-8 border-l-2 border-gray-200 group">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-airbnb-rose group-hover:bg-airbnb-rose transition-colors"></div>
                    <div className="bg-white p-6 rounded-2xl airbnb-shadow border border-gray-100 mb-2">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                        <div>
                          <h4 className="font-bold text-black text-lg leading-tight">{exp.role}</h4>
                          <p className="airbnb-rose font-semibold text-sm">{exp.company} • {exp.location}</p>
                        </div>
                        <span className="bg-gray-100 text-[#767676] px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">{exp.period}</span>
                      </div>
                      <p className="text-sm text-[#767676] mb-4 leading-relaxed">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="flex items-start text-sm text-[#484848]">
                            <ChevronRight size={14} className="mt-1 mr-2 text-airbnb-rose flex-shrink-0" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 airbnb-shadow transition-all hover:scale-[1.02]">
                <Target className="airbnb-rose mb-4" size={24} />
                <h4 className="font-bold text-black mb-2">Management</h4>
                <p className="text-sm text-[#767676]">Gestion d'équipes multiculturelles et virtuelles sur plusieurs pays.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 airbnb-shadow transition-all hover:scale-[1.02]">
                <Zap className="text-[#00A699] mb-4" size={24} />
                <h4 className="font-bold text-black mb-2">Performance</h4>
                <p className="text-sm text-[#767676]">Optimisation continue du P&L et des budgets projets complexes.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Education & Certs */}
          <div className="lg:col-span-5 space-y-8">
            {/* Education Box */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-airbnb-rose/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
              <div className="flex items-center space-x-3 mb-6 relative">
                <GraduationCap className="airbnb-rose" size={28} />
                <h3 className="text-xl font-bold text-black">Formation</h3>
              </div>
              <div className="space-y-5">
                <div className="relative">
                  <p className="text-base font-bold text-black leading-snug">Master Management des solutions Data & Digitales</p>
                  <p className="text-[#767676] font-medium mt-1 text-sm">3IL France</p>
                  <div className="mt-2 inline-block px-3 py-1 bg-airbnb-rose/10 rounded-lg text-xs font-bold text-airbnb-rose">En cours 2024 – 2026</div>
                </div>
                <div className="relative">
                  <p className="text-base font-bold text-black leading-snug">Master Data Science et Intelligence Artificielle</p>
                  <p className="text-[#767676] font-medium mt-1 text-sm">ESMT - École Supérieure Multinationale de Télécom</p>
                  <div className="mt-2 inline-block px-3 py-1 bg-airbnb-rose/10 rounded-lg text-xs font-bold text-airbnb-rose">En cours 2024 – 2026</div>
                </div>
                <div className="relative">
                  <p className="text-base font-bold text-black leading-snug">Spécialisation Stratégie d'affaires</p>
                  <p className="text-[#767676] font-medium mt-1 text-sm">University of Virginia</p>
                  <div className="mt-2 inline-block px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-[#484848]">Nov. 2021 – Mars 2022</div>
                </div>
                <div className="relative">
                  <p className="text-base font-bold text-black leading-snug">Réseaux et Télécommunications</p>
                  <p className="text-[#767676] font-medium mt-1 text-sm">Institut Universitaire de Technologie</p>
                  <div className="mt-2 inline-block px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-[#484848]">2014 – Mars 2015</div>
                </div>
              </div>
            </div>

            {/* Certifications Box */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <Award className="airbnb-rose" size={28} />
                <h3 className="text-xl font-bold text-black">Certifications</h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.name} className="flex items-center justify-between p-3 rounded-xl border border-gray-50 hover:bg-gray-50 hover:border-airbnb-rose/20 transition-all cursor-default">
                    <div className="flex items-center space-x-3">
                      <ShieldCheck className="text-[#00A699]" size={18} />
                      <span className="font-bold text-sm text-[#484848]">{cert.name}</span>
                    </div>
                    <span className="text-[10px] font-bold text-[#767676] uppercase px-2 py-0.5 bg-gray-100 rounded-md">{cert.year || 'Vérifié'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote / Philosophy */}
            <div className="p-8 rounded-3xl bg-black text-white relative overflow-hidden">
               <Briefcase className="absolute -bottom-4 -right-4 text-white/10" size={120} />
               <p className="text-lg font-medium italic relative z-10">
                 "Ma mission est de transformer la complexité technologique en opportunités de croissance durable."
               </p>
               <p className="mt-4 text-airbnb-rose font-bold relative z-10">— Christian NDZUNE</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
