import React from 'react';

const HeroBannerEmprendedores: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
      <section id="hero-emprendedores" className="relative bg-gradient-to-br from-[#25a86b] via-[#1a8a54] to-[#0f6b42] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              <div className="mb-6 opacity-0 translate-y-8 animate-fadeInUp">
                <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium backdrop-blur-sm">
                  🚀 Especial para Emprendedores
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                Impulsa tu
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                  Emprendimiento
                </span>
                con Tecnología
              </h1>

              <p className="text-lg md:text-xl text-green-100 mb-8 max-w-2xl opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                Soluciones web especializadas para emprendedores que buscan destacar en el mercado digital con presupuestos inteligentes y resultados garantizados.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                <button
                  onClick={() => scrollToSection('plan-emprendedor')}
                  className="px-8 py-4 bg-white text-[#25a86b] rounded-xl font-semibold hover:bg-gray-50 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Ver Plan Emprendedor
                </button>
                <button
                  onClick={() => scrollToSection('contacto')}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-[#25a86b] transform hover:scale-105 hover:-translate-y-1 transition-all duration-300"
                >
                  Consulta Gratuita
                </button>
              </div>


            </div>

            {/* Visual Element */}
            <div className="relative opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
              <div className="relative z-10">
                {/* Main illustration */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="space-y-6">
                    {/* Mockup elements */}
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">💡</span>
                      </div>
                      <div>
                        <div className="h-3 bg-white/30 rounded w-32 mb-2"></div>
                        <div className="h-2 bg-white/20 rounded w-24"></div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-400 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">🎯</span>
                      </div>
                      <div>
                        <div className="h-3 bg-white/30 rounded w-28 mb-2"></div>
                        <div className="h-2 bg-white/20 rounded w-20"></div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-400 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">🚀</span>
                      </div>
                      <div>
                        <div className="h-3 bg-white/30 rounded w-36 mb-2"></div>
                        <div className="h-2 bg-white/20 rounded w-28"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


            </div>
          </div>
        </div>


      </section>
    </>
  );
};

export default HeroBannerEmprendedores;
