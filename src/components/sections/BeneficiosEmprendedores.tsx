import React from 'react';

const BeneficiosEmprendedores: React.FC = () => {
  const beneficios = [
    {
      icon: '⚡',
      title: 'Entrega Rápida',
      description: 'Tu sitio web estará listo en 7-10 días hábiles para que puedas empezar a vender lo antes posible.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: '💰',
      title: 'Precio Fijo',
      description: 'Sin sorpresas. Un precio único y transparente, perfecto para el presupuesto de tu startup.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '📈',
      title: 'Optimizado para Ventas',
      description: 'Diseño enfocado en conversiones para maximizar las ventas y leads de tu emprendimiento.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🎯',
      title: 'Enfoque en Resultados',
      description: 'Cada elemento está diseñado para generar confianza y convertir visitantes en clientes.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🔧',
      title: 'Fácil de Administrar',
      description: 'Sistema intuitivo que te permite actualizar contenido sin conocimientos técnicos.',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: '🚀',
      title: 'Escalable',
      description: 'Tu sitio puede crecer contigo. Fácil de expandir cuando tu emprendimiento crezca.',
      color: 'from-rose-500 to-red-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f3240] mb-6">
            ¿Por qué elegir 
            <span className="block text-[#25a86b]">DogmaCode?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Entendemos los desafíos únicos de los emprendedores y hemos diseñado nuestro servicio para ayudarte a superar cada obstáculo.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beneficios.map((beneficio, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#25a86b]/30 hover:-translate-y-2"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/5 to-[#1a8a54]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${beneficio.color} rounded-2xl mb-6 text-2xl transform group-hover:scale-110 transition-transform duration-300`}>
                  {beneficio.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-[#2f3240] mb-4 group-hover:text-[#25a86b] transition-colors duration-300">
                  {beneficio.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {beneficio.description}
                </p>
              </div>

              {/* Decorative element */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-[#25a86b]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[#25a86b] to-[#1a8a54] rounded-3xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              ¿Listo para llevar tu emprendimiento al siguiente nivel?
            </h3>
            <p className="text-green-100 mb-8 max-w-2xl mx-auto">
              Únete a los más de 50 emprendedores que han confiado en nosotros para construir su presencia digital.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contacto');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white text-[#25a86b] px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Comenzar Mi Proyecto
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BeneficiosEmprendedores;
