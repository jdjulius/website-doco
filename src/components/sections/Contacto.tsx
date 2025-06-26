import type React from 'react';

interface ContactoProps {
    formData: {
        nombre: string;
        email: string;
        telefono: string;
        tipoPlan: string;
        mensaje: string;
    };
    isSubmitting: boolean;
    submitMessage: string;
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    handleSubmit: (e: React.FormEvent) => void;
}

const Contacto: React.FC<ContactoProps> = ({
    formData,
    isSubmitting,
    submitMessage,
    handleInputChange,
    handleSubmit
}) => {
    return (
        <section id="contacto" className="py-20 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">                <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    <span className="text-white">Hablemos de tu</span>
                    <span className="block text-[#24bd89]">Proyecto</span>
                </h2>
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
                                </label>                                <select
                                    id="tipoPlan"
                                    name="tipoPlan"
                                    value={formData.tipoPlan}
                                    onChange={handleInputChange}
                                    required
                                    className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#24bd89] focus:border-transparent transition-all appearance-none bg-white cursor-pointer ${!formData.tipoPlan ? 'text-gray-400' : 'text-gray-900'}`}
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                                        backgroundPosition: 'right 0.75rem center',
                                        backgroundRepeat: 'no-repeat',
                                        backgroundSize: '1.5em 1.5em'
                                    }}
                                >
                                    <option value="">Selecciona un plan</option>
                                    <option value="Plan Básico">Plan Básico - $299</option>
                                    <option value="Plan Medio">Plan Medio - $449</option>
                                    <option value="Plan Avanzado">Plan Avanzado - $599 (Más Popular)</option>
                                    <option value="Plan Premium">Plan Premium - $799</option>
                                    <option value="Consulta Personalizada">Consulta Personalizada</option>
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
                                * Campos obligatorios.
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
    );
};

export default Contacto;
