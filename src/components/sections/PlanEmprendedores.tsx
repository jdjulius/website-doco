import React from 'react';

const PlanEmprendedores: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="plan-emprendedor" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f3240] mb-6">
            Plan Especializado para
            <span className="block text-[#25a86b]">Emprendedores</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            El punto de partida para negocios que están construyendo su presencia digital desde cero — con todo lo que necesitan y nada que sobre.
          </p>
        </div>

        {/* Plan Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Features */}
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-[#25a86b]/5 to-[#1a8a54]/5 p-6 rounded-2xl border border-[#25a86b]/20">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🚀</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#2f3240] mb-2">Desarrollo Web Completo</h3>
                  <p className="text-gray-600">Sitio web profesional, responsive y optimizado para conversiones con diseño personalizado.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500/5 to-blue-600/5 p-6 rounded-2xl border border-blue-500/20">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">📱</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#2f3240] mb-2">Diseño Mobile-First</h3>
                  <p className="text-gray-600">Optimización completa para dispositivos móviles, donde está la mayoría de tus clientes.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500/5 to-purple-600/5 p-6 rounded-2xl border border-purple-500/20">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">⚡</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#2f3240] mb-2">Velocidad de Carga</h3>
                  <p className="text-gray-600">Optimización avanzada para tiempos de carga rápidos y mejor experiencia de usuario.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-500/5 to-orange-600/5 p-6 rounded-2xl border border-orange-500/20">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🔍</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#2f3240] mb-2">SEO Optimizado</h3>
                  <p className="text-gray-600">Configuración SEO completa para aparecer en los primeros resultados de Google.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#25a86b]/20 to-[#1a8a54]/20 rounded-3xl blur-xl"></div>
            <div className="relative bg-white border-2 border-[#25a86b]/20 rounded-3xl p-8 shadow-xl">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] rounded-2xl mb-4">
                  <span className="text-white text-2xl">💎</span>
                </div>
                <h3 className="text-2xl font-bold text-[#2f3240] mb-2">Plan Emprendedor</h3>
                <p className="text-gray-600">Perfecto para startups</p>
              </div>

              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-[#25a86b] mb-2">$250</div>
                <div className="text-gray-500">Pago único</div>
                <div className="text-sm text-[#25a86b] font-medium mt-1">Sin mensualidades</div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Diseño web profesional</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Hasta 3 páginas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Formulario de contacto</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Integración redes sociales</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">SEO básico incluido</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Certificado SSL incluido</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">1 correo corporativo</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-[#25a86b] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Soporte 30 días</span>
                </div>
              </div>

              <button
                onClick={scrollToContact}
                className="w-full bg-gradient-to-r from-[#25a86b] to-[#1a8a54] text-white py-4 rounded-xl font-semibold hover:from-[#1a8a54] hover:to-[#25a86b] transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Empezar con este plan
              </button>

              <div className="mt-5 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-600 text-center">
                  <span className="font-medium text-[#25a86b]">Construimos tu sitio pensando en los próximos 2 años.</span>{' '}
                  Cuando crezcas, actualizar es sencillo — solo pagas la diferencia y no pierdes lo que ya tienes.
                </p>
              </div>

              <div className="text-center mt-4">
                <p className="text-sm text-gray-500">
                  ¿Tienes dudas? <button onClick={scrollToContact} className="text-[#25a86b] hover:underline">La primera consulta es sin costo</button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanEmprendedores;
