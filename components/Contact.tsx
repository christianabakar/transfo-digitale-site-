
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Merci pour votre message ! Christian vous recontactera bientôt.");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 tracking-tight">Parlons de votre projet</h2>
              <p className="text-lg text-[#767676] leading-relaxed">
                Vous avez un besoin en ingénierie de données, en business intelligence ou vous souhaitez intégrer l'IA dans vos processus métiers ? Je suis disponible pour échanger sur vos problématiques.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-airbnb-rose group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#767676] uppercase">Email</p>
                  <p className="text-lg font-medium">andzune@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-airbnb-rose group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#767676] uppercase">Téléphone</p>
                  <p className="text-lg font-medium">+225 07 78 51 74 42</p>
                  <p className="text-lg font-medium">+225 07 02 07 19 90</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-airbnb-rose group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#767676] uppercase">Localisation</p>
                  <p className="text-lg font-medium">Abidjan, Côte d'Ivoire</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-10 rounded-3xl airbnb-shadow border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-black ml-1">Nom complet</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Jean Dupont"
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-airbnb-rose focus:ring-0 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-black ml-1">Email professionnel</label>
                <input 
                  type="email" 
                  required
                  placeholder="email@exemple.com"
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-airbnb-rose focus:ring-0 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-black ml-1">Votre message</label>
                <textarea 
                  rows={4} 
                  required
                  placeholder="Décrivez brièvement votre projet ou votre demande..."
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-airbnb-rose focus:ring-0 transition-all outline-none resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-airbnb-rose text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:opacity-90 transition-all card-hover"
              >
                <span>Envoyer le message</span>
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
