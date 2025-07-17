import React from 'react';

const TestimoniosEmprendedores: React.FC = () => {
  const testimonios = [
    {
      name: 'María González',
      company: 'TechStart Solutions',
      role: 'CEO & Fundadora',
      avatar: '👩‍💼',
      testimonial: 'DogmaCode entendió perfectamente nuestra visión como startup. El sitio web que crearon no solo se ve increíble, sino que ha generado un 300% más de leads en nuestros primeros dos meses.',
      rating: 5,
      sector: 'Tecnología'
    },
    {
      name: 'Carlos Rodríguez',
      company: 'EcoVerde',
      role: 'Fundador',
      avatar: '👨‍🌾',
      testimonial: 'Como emprendedor, necesitaba una solución rápida y económica. El equipo de DogmaCode entregó exactamente lo que prometió en tiempo récord. Mi negocio verde nunca había tenido tanta visibilidad.',
      rating: 5,
      sector: 'Sustentabilidad'
    },
    {
      name: 'Ana Patricia López',
      company: 'FitLife Coaching',
      role: 'Emprendedora',
      avatar: '👩‍🏋️',
      testimonial: 'El plan emprendedor fue perfecto para mi presupuesto. Ahora tengo una presencia profesional online que me permite competir con empresas mucho más grandes. ¡Recomendado al 100%!',
      rating: 5,
      sector: 'Fitness & Wellness'
    },
    {
      name: 'Diego Martínez',
      company: 'AgroTech',
      role: 'Co-fundador',
      avatar: '👨‍💻',
      testimonial: 'Lo que más me gustó fue la comprensión del ecosistema emprendedor. No solo crearon un sitio web, sino que nos dieron una herramienta de ventas que realmente funciona.',
      rating: 5,
      sector: 'AgriTech'
    },
    {
      name: 'Sofía Hernández',
      company: 'CreativeStudio',
      role: 'Directora Creativa',
      avatar: '👩‍🎨',
      testimonial: 'La velocidad de entrega fue impresionante. En menos de 10 días tenía mi sitio web funcionando y generando clientes. El soporte post-entrega también ha sido excepcional.',
      rating: 5,
      sector: 'Diseño'
    },
    {
      name: 'Roberto Silva',
      company: 'FoodTech Hub',
      role: 'CEO',
      avatar: '👨‍🍳',
      testimonial: 'Invertir en DogmaCode fue la mejor decisión para mi foodtech. El sitio web se ve profesional, carga súper rápido y ha sido clave para conseguir nuestros primeros inversionistas.',
      rating: 5,
      sector: 'FoodTech'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f3240] mb-6">
            Lo que dicen nuestros
            <span className="block text-[#25a86b]">Emprendedores</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Historias reales de emprendedores que han transformado sus negocios con una presencia digital profesional.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonios.map((testimonio, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#25a86b]/30 group"
            >
              {/* Rating Stars */}
              <div className="flex items-center mb-4">
                {[...Array(testimonio.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonio.testimonial}"
              </p>

              {/* Author Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] rounded-full flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300">
                  {testimonio.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-[#2f3240] group-hover:text-[#25a86b] transition-colors duration-300">
                    {testimonio.name}
                  </div>
                  <div className="text-sm text-gray-500">{testimonio.role}</div>
                  <div className="text-sm font-medium text-[#25a86b]">{testimonio.company}</div>
                </div>
              </div>

              {/* Sector Badge */}
              <div className="mt-4">
                <span className="inline-block px-3 py-1 bg-[#25a86b]/10 text-[#25a86b] text-xs font-medium rounded-full">
                  {testimonio.sector}
                </span>
              </div>

              {/* Decorative quote */}
              <div className="absolute top-4 right-6 text-[#25a86b]/20 text-4xl font-serif">"</div>
            </div>
          ))}
        </div>

      

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-[#2f3240] mb-4">
            ¿Quieres ser el próximo caso de éxito?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Únete a la comunidad de emprendedores exitosos que han confiado en nosotros.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contacto');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-gradient-to-r from-[#25a86b] to-[#1a8a54] text-white px-8 py-4 rounded-xl font-semibold hover:from-[#1a8a54] hover:to-[#25a86b] transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Solicitar Consulta Gratuita
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimoniosEmprendedores;
