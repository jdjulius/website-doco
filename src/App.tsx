import type React from 'react';
import { useState, useEffect } from 'react';

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoPlan: '',
    mensaje: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Función para seleccionar plan y navegar al formulario
  const handlePlanSelection = (planName: string) => {
    setFormData(prev => ({
      ...prev,
      tipoPlan: planName
    }));

    // Navegar a la sección de contacto
    setTimeout(() => {
      const contactSection = document.getElementById('contacto');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envío del formulario
    setTimeout(() => {
      setSubmitMessage('¡Gracias por tu mensaje! Te contactaremos pronto.');
      setFormData({ nombre: '', email: '', telefono: '', tipoPlan: '', mensaje: '' });
      setIsSubmitting(false);

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => setSubmitMessage(''), 5000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-[#2f3240]">
                WebCreator Pro
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#inicio" className="text-[#2f3240] hover:text-[#24bd89] transition-colors">Inicio</a>
              <a href="#sobre-nosotros" className="text-[#2f3240] hover:text-[#24bd89] transition-colors">Nosotros</a>
              <a href="#por-que-nosotros" className="text-[#2f3240] hover:text-[#24bd89] transition-colors">¿Por qué?</a>
              <a href="#servicios" className="text-[#2f3240] hover:text-[#24bd89] transition-colors">Servicios</a>
              <a href="#planes" className="text-[#2f3240] hover:text-[#24bd89] transition-colors">Planes</a>
              <a href="#portafolio" className="text-[#2f3240] hover:text-[#24bd89] transition-colors">Portafolio</a>
              <a href="#contacto" className="bg-[#24bd89] text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">
                Contactar
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 xl:my-[175px]">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-[#2f3240] mb-6">
              Páginas Web prueba 2
              <span className="block text-[#24bd89]">
                Profesionales
              </span>
            </h1>
            <p className="text-xl text-[#2f3240] mb-8 max-w-3xl mx-auto">
              Creamos páginas web modernas, elegantes y funcionales que impulsan tu negocio.
              Diseños únicos y experiencias excepcionales para tus clientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#planes" className="bg-[#24bd89] text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all text-center">
                Ver Planes
              </a>
              <a href="#portafolio" className="border-2 border-[#24bd89] text-[#24bd89] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#24bd89] hover:text-white transition-all text-center">
                Ver Portafolio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Nosotros */}
      <section id="sobre-nosotros" className="py-20 bg-[#2f3240]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sobre Nosotros</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Somos un equipo apasionado de diseñadores y desarrolladores web comprometidos
              con crear soluciones digitales excepcionales.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#24bd89] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Diseño Creativo</h3>
              <p className="text-gray-300">Diseños únicos y modernos que reflejan la personalidad de tu marca</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#24bd89] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Alto Rendimiento</h3>
              <p className="text-gray-300">Sitios web rápidos y optimizados para una excelente experiencia de usuario</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#24bd89] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Responsive</h3>
              <p className="text-gray-300">Perfecta adaptación a todos los dispositivos y tamaños de pantalla</p>
            </div>
          </div>
        </div>
      </section>

      {/* Por qué trabajar con nosotros */}
      <section id="por-que-nosotros" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#2f3240] mb-6">
              ¿Por qué trabajar
              <span className="block text-[#24bd89]">con nosotros?</span>
            </h2>
            <p className="text-xl text-[#2f3240] max-w-3xl mx-auto">
              Ofrecemos soluciones web completas con la experiencia y dedicación que tu negocio necesita
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Diseño UI/UX Centrado",
                description: "Interfaces intuitivas y experiencias de usuario excepcionales",
                icon: "🎨"
              },
              {
                title: "Soluciones E-Commerce",
                description: "Tiendas online optimizadas para conversión y ventas",
                icon: "🛒"
              },
              {
                title: "Diseño Responsive",
                description: "Perfecta adaptación a móviles, tablets y desktop",
                icon: "📱"
              },
              {
                title: "Optimización SEO",
                description: "Posicionamiento web para mayor visibilidad online",
                icon: "📈"
              },
              {
                title: "Tecnologías Modernas",
                description: "Desarrollo con las últimas tecnologías y frameworks",
                icon: "⚡"
              },
              {
                title: "Soluciones Personalizadas",
                description: "Cada proyecto adaptado a tus necesidades específicas",
                icon: "🔧"
              },
              {
                title: "Comunicación Transparente",
                description: "Mantenemos informado sobre cada etapa del proyecto",
                icon: "💬"
              },
              {
                title: "Carritos de Compra",
                description: "Sistemas de venta online robustos y seguros",
                icon: "💳"
              },
              {
                title: "Cumplimiento de Plazos",
                description: "Entregamos tu proyecto en tiempo y forma acordados",
                icon: "⏰"
              }
            ].map((feature) => (
              <div key={feature.title} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-[#24bd89] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#2f3240] mb-3">{feature.title}</h3>
                <p className="text-[#2f3240] opacity-80">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Tecnologías que manejamos */}
          <div className="bg-[#2f3240] py-16 -mx-4 sm:-mx-6 lg:-mx-8 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="text-2xl font-bold text-white text-center mb-8">
                Tecnologías que manejamos
              </h3>
              <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">⚛️</span>
                  <span className="text-lg font-medium text-white">React</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">🔷</span>
                  <span className="text-lg font-medium text-white">WordPress</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">🎨</span>
                  <span className="text-lg font-medium text-white">Figma</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">⚡</span>
                  <span className="text-lg font-medium text-white">Next.js</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">💨</span>
                  <span className="text-lg font-medium text-white">Tailwind</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">🛍️</span>
                  <span className="text-lg font-medium text-white">Shopify</span>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center">
                <a
                  href="#contacto"
                  className="bg-[#24bd89] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#1fa876] hover:shadow-xl transition-all inline-block"
                >
                  Obtener Cotización Gratuita
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2f3240] mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-[#2f3240] max-w-3xl mx-auto">
              Ofrecemos una gama completa de servicios digitales para hacer crecer tu presencia online
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Diseño Web",
                description: "Diseños modernos y atractivos que convierten visitantes en clientes",
                icon: "🎨"
              },
              {
                title: "Desarrollo Frontend",
                description: "Interfaces interactivas con las últimas tecnologías web",
                icon: "💻"
              },
              {
                title: "E-commerce",
                description: "Tiendas online completas con sistemas de pago integrados",
                icon: "🛒"
              },
              {
                title: "SEO Optimización",
                description: "Optimización para motores de búsqueda y mayor visibilidad",
                icon: "📈"
              },
              {
                title: "Hosting & Dominio",
                description: "Hosting confiable y gestión completa de dominios",
                icon: "🌐"
              },
              {
                title: "Mantenimiento",
                description: "Soporte técnico continuo y actualizaciones regulares",
                icon: "🔧"
              }
            ].map((service) => (
              <div key={service.title} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-[#2f3240]">{service.title}</h3>
                <p className="text-[#2f3240]">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="py-20 bg-[#2f3240]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Planes de Páginas Web</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Elige el plan perfecto para tu negocio. Todos incluyen diseño profesional y hosting
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Plan Básico */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[#24bd89] transition-colors">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#2f3240] mb-2">Plan Básico</h3>
                <div className="text-4xl font-bold text-[#24bd89] mb-6">
                  $299
                  <span className="text-lg text-gray-500 font-normal">/único pago</span>
                </div>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Diseño web profesional
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Hasta 5 páginas
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Responsive (móvil/tablet)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Formulario de contacto
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Optimización SEO básica
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Hosting gratuito 1 año
                  </li>
                </ul>
                <button
                  onClick={() => handlePlanSelection('Plan Básico')}
                  className="w-full bg-[#24bd89] text-white py-3 rounded-lg font-semibold hover:bg-[#1fa876] transition-colors xl:my-[34px]"
                >
                  Elegir Plan Básico
                </button>
              </div>
            </div>

            {/* Plan Premium */}
            <div className="bg-[#24bd89] text-white rounded-xl p-8 relative">
              <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                Más Popular
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Plan Premium</h3>
                <div className="text-4xl font-bold mb-6">
                  $599
                  <span className="text-lg opacity-80 font-normal">/único pago</span>
                </div>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-300 mr-2">✓</span>
                    Todo lo del Plan Básico
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-300 mr-2">✓</span>
                    Hasta 10 páginas
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-300 mr-2">✓</span>
                    Blog integrado
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-300 mr-2">✓</span>
                    E-commerce básico (hasta 20 productos)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-300 mr-2">✓</span>
                    Integración redes sociales
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-300 mr-2">✓</span>
                    Análiticas web
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-300 mr-2">✓</span>
                    Soporte prioritario
                  </li>
                </ul>
                <button
                  onClick={() => handlePlanSelection('Plan Premium')}
                  className="w-full bg-white text-[#24bd89] py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Elegir Plan Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portafolio */}
      <section id="portafolio" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2f3240] mb-4">Nuestro Portafolio</h2>
            <p className="text-xl text-[#2f3240] max-w-3xl mx-auto">
              Algunos de nuestros trabajos más recientes que demuestran nuestra calidad y creatividad
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Restaurante Gourmet",
                category: "Gastronomía",
                image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              },
              {
                title: "Clínica Dental",
                category: "Salud",
                image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              },
              {
                title: "Tienda de Moda",
                category: "E-commerce",
                image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              },
              {
                title: "Estudio de Arquitectura",
                category: "Profesional",
                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              },
              {
                title: "Gimnasio Fitness",
                category: "Deportes",
                image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              },
              {
                title: "Agencia de Viajes",
                category: "Turismo",
                image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              }
            ].map((project) => (
              <div key={project.title} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <span className="text-sm text-[#24bd89] font-semibold">{project.category}</span>
                  <h3 className="text-xl font-semibold text-[#2f3240] mt-1">{project.title}</h3>
                  <button className="mt-3 text-[#24bd89] hover:text-[#1fa876] font-medium transition-colors">
                    Ver Proyecto →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20 bg-[#2f3240]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contáctanos</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              ¿Listo para llevar tu negocio al siguiente nivel? Contáctanos y recibe una cotización personalizada
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Formulario de Contacto */}
            <div className="bg-white p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-[#2f3240] mb-6">Envíanos un mensaje</h3>

              {submitMessage && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  {submitMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-[#2f3240] mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#24bd89] focus:border-transparent transition-all"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#2f3240] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#24bd89] focus:border-transparent transition-all"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium text-[#2f3240] mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#24bd89] focus:border-transparent transition-all"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="tipoPlan" className="block text-sm font-medium text-[#2f3240] mb-2">
                    Plan de Interés *
                  </label>
                  <select
                    id="tipoPlan"
                    name="tipoPlan"
                    value={formData.tipoPlan}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#24bd89] focus:border-transparent transition-all bg-white"
                  >
                    <option value="">Selecciona un plan</option>
                    <option value="Plan Básico">Plan Básico - $299</option>
                    <option value="Plan Premium">Plan Premium - $599</option>
                    <option value="Consulta Personalizada">Consulta Personalizada</option>
                    <option value="Solo Información">Solo necesito información</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-[#2f3240] mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#24bd89] focus:border-transparent transition-all resize-none"
                    placeholder="Cuéntanos sobre tu proyecto y cómo podemos ayudarte..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#24bd89] text-white py-4 px-6 rounded-lg font-semibold hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                </button>

                <p className="text-sm text-gray-500 text-center">
                  * Campos obligatorios. Responderemos en menos de 24 horas.
                </p>
              </form>
            </div>

            {/* Información de Contacto */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Información de Contacto</h3>
                <p className="text-gray-300 mb-8">
                  Estamos aquí para ayudarte a crear la página web perfecta para tu negocio.
                  Contáctanos por cualquiera de estos medios:
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#24bd89] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📧</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Email</h4>
                    <p className="text-gray-300">info@webcreatorpro.com</p>
                    <p className="text-gray-300">ventas@webcreatorpro.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#24bd89] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📱</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Teléfono</h4>
                    <p className="text-gray-300">+1 (555) 123-4567</p>
                    <p className="text-gray-300">WhatsApp: +1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#24bd89] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📍</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Ubicación</h4>
                    <p className="text-gray-300">123 Web Street</p>
                    <p className="text-gray-300">Digital City, DC 12345</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#24bd89] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">⏰</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Horarios</h4>
                    <p className="text-gray-300">Lunes - Viernes: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-300">Sábados: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Call to Action adicional */}
              <div className="bg-[#24bd89] p-6 rounded-xl text-white">
                <h4 className="text-xl font-bold mb-2">¿Necesitas una cotización rápida?</h4>
                <p className="mb-4 opacity-90">
                  Llámanos directamente y recibe una cotización personalizada en minutos.
                </p>
                <a
                  href="tel:+15551234567"
                  className="inline-flex items-center bg-white text-[#24bd89] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  <span className="mr-2">📞</span>
                  Llamar Ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-[#2f3240] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-[#2f3240] mb-4">
                WebCreator Pro
              </h3>
              <p className="text-[#2f3240] mb-4">
                Creamos páginas web profesionales que impulsan tu negocio al siguiente nivel.
              </p>
              <div className="flex space-x-4">
                <span className="w-8 h-8 bg-[#24bd89] text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1fa876]">f</span>
                <span className="w-8 h-8 bg-[#24bd89] text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1fa876]">t</span>
                <span className="w-8 h-8 bg-[#24bd89] text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1fa876]">in</span>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#2f3240]">Servicios</h4>
              <ul className="space-y-2 text-[#2f3240]">
                <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">Diseño Web</a></li>
                <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">Desarrollo</a></li>
                <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">E-commerce</a></li>
                <li><a href="#servicios" className="hover:text-[#24bd89] transition-colors">SEO</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#2f3240]">Empresa</h4>
              <ul className="space-y-2 text-[#2f3240]">
                <li><a href="#sobre-nosotros" className="hover:text-[#24bd89] transition-colors">Sobre Nosotros</a></li>
                <li><a href="#portafolio" className="hover:text-[#24bd89] transition-colors">Portafolio</a></li>
                <li><a href="#inicio" className="hover:text-[#24bd89] transition-colors">Testimonios</a></li>
                <li><a href="#contacto" className="hover:text-[#24bd89] transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#2f3240]">Contacto</h4>
              <ul className="space-y-2 text-[#2f3240]">
                <li>📧 info@webcreatorpro.com</li>
                <li>📱 +1 (555) 123-4567</li>
                <li>📍 123 Web Street, Digital City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 mt-8 pt-8 text-center text-[#2f3240]">
            <p>&copy; 2025 WebCreator Pro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botón WhatsApp Sticky */}
      <a
        href="https://wa.me/15551234567?text=Hola,%20me%20interesa%20obtener%20información%20sobre%20sus%20servicios%20de%20páginas%20web.%20¿Podrían%20ayudarme?"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#24bd89] text-white p-4 rounded-full shadow-lg hover:bg-[#1fa876] transition-all duration-300 hover:scale-110 group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Ícono de WhatsApp SVG */}
        <svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
        </svg>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-[#2f3240] text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          ¡Chatea con nosotros!
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#2f3240]" />
        </div>
      </a>

      {/* Pulso animado para llamar la atención */}
      <div className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-[#24bd89] opacity-75 animate-ping" />
    </div>
  );
}

export default App;
