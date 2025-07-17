import React from 'react';

interface ContactoEmprendedoresProps {
  formData: {
    nombre: string;
    email: string;
    telefono: string;
    empresa: string;
    sector: string;
    mensaje: string;
    tipoPlan: string;
  };
  isSubmitting: boolean;
  submitMessage: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
}

const ContactoEmprendedores: React.FC<ContactoEmprendedoresProps> = ({
  formData,
  isSubmitting,
  submitMessage,
  handleInputChange,
  handleSubmit
}) => {
  const sectores = [
    'Tecnología',
    'E-commerce',
    'Salud y Bienestar',
    'Educación',
    'Fintech',
    'Foodtech',
    'Sustentabilidad',
    'Servicios Profesionales',
    'Manufactura',
    'Turismo',
    'Otro'
  ];

  return (
    <section id="contacto-emprendedor" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f3240] mb-6">
            ¿Listo para impulsar tu
            <span className="block text-[#25a86b]">Emprendimiento?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cuéntanos sobre tu proyecto y te ayudaremos a crear la presencia digital que tu emprendimiento necesita.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-[#2f3240] mb-4">Solicita tu Consulta Gratuita</h3>
              <p className="text-gray-600">
                Completa el formulario y en menos de 24 horas te contactaremos para agendar tu consulta personalizada.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nombre */}
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all duration-300"
                  placeholder="Tu nombre completo"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all duration-300"
                  placeholder="tu@email.com"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all duration-300"
                  placeholder="+57 300 123 4567"
                />
              </div>

              {/* Empresa */}
              <div>
                <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de tu emprendimiento *
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all duration-300"
                  placeholder="Nombre de tu startup o empresa"
                />
              </div>

              {/* Sector */}
              <div>
                <label htmlFor="sector" className="block text-sm font-medium text-gray-700 mb-2">
                  Sector/Industria *
                </label>
                <select
                  id="sector"
                  name="sector"
                  value={formData.sector}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all duration-300"
                >
                  <option value="">Selecciona tu sector</option>
                  {sectores.map((sector) => (
                    <option key={sector} value={sector}>{sector}</option>
                  ))}
                </select>
              </div>

              {/* Mensaje */}
              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                  Cuéntanos sobre tu proyecto *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all duration-300"
                  placeholder="Describe tu emprendimiento, objetivos y qué necesitas..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-[#25a86b] to-[#1a8a54] hover:from-[#1a8a54] hover:to-[#25a86b] transform hover:-translate-y-1 shadow-lg hover:shadow-xl'
                } text-white`}
              >
                {isSubmitting ? 'Enviando...' : 'Solicitar Consulta Gratuita'}
              </button>

              {/* Submit Message */}
              {submitMessage && (
                <div className={`p-4 rounded-xl ${
                  submitMessage.includes('❌') 
                    ? 'bg-red-50 border border-red-200 text-red-800' 
                    : 'bg-green-50 border border-green-200 text-green-800'
                }`}>
                  {submitMessage}
                </div>
              )}
            </form>
          </div>

          {/* Info Panel */}
          <div className="space-y-8">
            {/* Benefits */}
            <div className="bg-gradient-to-br from-[#25a86b] to-[#1a8a54] rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">¿Qué incluye tu consulta gratuita?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Análisis de tu proyecto</h4>
                    <p className="text-green-100 text-sm">Revisión completa de tus necesidades y objetivos</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Estrategia personalizada</h4>
                    <p className="text-green-100 text-sm">Plan específico para tu emprendimiento</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Propuesta a medida</h4>
                    <p className="text-green-100 text-sm">Cotización detallada sin compromisos</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Consejos de experto</h4>
                    <p className="text-green-100 text-sm">Tips para impulsar tu presencia digital</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-[#2f3240] mb-6">Otros medios de contacto</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#25a86b]/10 rounded-xl flex items-center justify-center">
                    <span className="text-[#25a86b] text-xl">📧</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2f3240]">Email</div>
                    <div className="text-gray-600">info@dogmacode.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#25a86b]/10 rounded-xl flex items-center justify-center">
                    <span className="text-[#25a86b] text-xl">💬</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2f3240]">WhatsApp</div>
                    <div className="text-gray-600">Respuesta inmediata</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#25a86b]/10 rounded-xl flex items-center justify-center">
                    <span className="text-[#25a86b] text-xl">⏰</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2f3240]">Horario</div>
                    <div className="text-gray-600">Lun - Vie: 9:00 AM - 6:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-gray-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-[#2f3240] mb-6">Preguntas Frecuentes</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#2f3240] mb-2">¿Cuánto tiempo toma el desarrollo?</h4>
                  <p className="text-gray-600 text-sm">Entre 7-10 días hábiles desde la aprobación del diseño.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#2f3240] mb-2">¿Incluye hosting?</h4>
                  <p className="text-gray-600 text-sm">Te ayudamos con la configuración del hosting más conveniente.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#2f3240] mb-2">¿Qué pasa después de la entrega?</h4>
                  <p className="text-gray-600 text-sm">Incluimos 30 días de soporte técnico sin costo adicional.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactoEmprendedores;
