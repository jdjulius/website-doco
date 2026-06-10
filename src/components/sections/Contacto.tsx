import React, { useEffect, useRef, useState } from 'react';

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
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);
    return (<section ref={sectionRef} id="contacto" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div>
                <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="font-bold mb-4" style={{ fontSize: '60px', lineHeight: '1.1' }}>
                        <span className="text-[#2f3240]">Hablemos de tu</span>
                        <span className="block text-[#25a86b]">Proyecto</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        ¿Listo para llevar tu negocio al siguiente nivel? Contáctanos y recibe una cotización personalizada
                    </p>
                    <div className="w-24 h-1 bg-[#25a86b] mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Formulario de Contacto */}                    <div className={`bg-white p-8 rounded-xl shadow-lg border border-gray-200 transition-all duration-700 delay-200 hover:shadow-xl hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h3 className="text-2xl font-bold text-[#2f3240] mb-6 flex items-center">
                            <i className="fi fi-ss-envelope mr-3 text-[#25a86b] transform transition-transform duration-300 hover:scale-110"></i>
                            Envíanos un mensaje
                        </h3>

                        {submitMessage && (
                            <div className={`mb-6 p-4 rounded-lg ${submitMessage.includes('Error') || submitMessage.includes('completa')
                                ? 'bg-red-100 border border-red-400 text-red-700'
                                : 'bg-green-100 border border-green-400 text-green-700'
                                }`}>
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
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all"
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
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all"
                                    placeholder="tu@email.com"
                                />
                            </div>                            <div>
                                <label htmlFor="telefono" className="block text-sm font-medium text-[#2f3240] mb-2">
                                    Teléfono
                                </label>
                                <input
                                    type="tel"
                                    id="telefono"
                                    name="telefono"
                                    value={formData.telefono}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all"
                                    placeholder="Ej: +502 4750-7745"
                                />
                            </div>

                            <div>
                                <label htmlFor="tipoPlan" className="block text-sm font-medium text-[#2f3240] mb-2">
                                    ¿Qué tipo de proyecto tienes en mente?
                                </label>
                                <select
                                    id="tipoPlan"
                                    name="tipoPlan"
                                    value={formData.tipoPlan}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all appearance-none bg-white cursor-pointer ${!formData.tipoPlan ? 'text-gray-400' : 'text-gray-900'}`}
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                                        backgroundPosition: 'right 0.75rem center',
                                        backgroundRepeat: 'no-repeat',
                                        backgroundSize: '1.5em 1.5em'
                                    }}
                                >
                                    <option value="">Selecciona una opción</option>
                                    <option value="Sitio informativo / corporativo">Sitio informativo / corporativo</option>
                                    <option value="Tienda en línea">Tienda en línea</option>
                                    <option value="Sistema o aplicación web">Sistema o aplicación web</option>
                                    <option value="Plataforma educativa">Plataforma educativa</option>
                                    <option value="Plan Emprendedores">Plan Emprendedores ($250)</option>
                                    <option value="Web Starter">Web Starter ($299)</option>
                                    <option value="Web Professional">Web Professional ($449)</option>
                                    <option value="Web Enterprise">Web Enterprise ($699)</option>
                                    <option value="Web Ultimate">Web Ultimate ($999)</option>
                                    <option value="Todavía no estoy seguro">Todavía no estoy seguro</option>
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
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25a86b] focus:border-transparent transition-all resize-none"
                                    placeholder="Cuéntanos sobre tu proyecto y cómo podemos ayudarte..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-[#25a86b] text-white py-4 px-6 rounded-lg font-semibold hover:bg-[#1a8a54] hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                            </button>

                            <p className="text-xs text-gray-400 text-center mt-2">
                                Recibirás una confirmación por correo de inmediato. Nos pondremos en contacto en menos de 24 horas hábiles con los próximos pasos.
                            </p>

                            <p className="text-sm text-gray-500 text-center">
                                * Campos obligatorios.
                            </p>
                        </form>
                    </div>

                    {/* Información de Contacto */}
                    <div className={`relative space-y-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        {/* Efectos de fondo modernos - similar a WhyWorkingWithUs */}
                        <div className="absolute inset-0 rounded-xl overflow-hidden">
                            {/* Grid pattern moderno */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="w-full h-full" style={{
                                    backgroundImage: 'radial-gradient(circle at 1px 1px, #25a86b 1px, transparent 0)',
                                    backgroundSize: '50px 50px'
                                }}></div>
                            </div>

                            {/* Gradientes dinámicos */}
                            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#25a86b]/10 rounded-full blur-3xl animate-pulse"></div>
                            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#25a86b]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
                            <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "4s" }}></div>

                            {/* Líneas geométricas */}
                            <div className="absolute inset-0 opacity-20">
                                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <linearGradient id="line-gradient-contact" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" style={{ stopColor: "#25a86b", stopOpacity: 0 }} />
                                            <stop offset="50%" style={{ stopColor: "#25a86b", stopOpacity: 1 }} />
                                            <stop offset="100%" style={{ stopColor: "#25a86b", stopOpacity: 0 }} />
                                        </linearGradient>
                                    </defs>
                                    <line x1="0%" y1="20%" x2="100%" y2="20%" stroke="url(#line-gradient-contact)" strokeWidth="1" className="animate-pulse" />
                                    <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="url(#line-gradient-contact)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: "1s" }} />
                                </svg>
                            </div>

                            {/* Partículas flotantes modernas */}
                            <div className="absolute inset-0 opacity-30">
                                {[...Array(12)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"
                                        style={{
                                            left: `${Math.random() * 100}%`,
                                            top: `${Math.random() * 100}%`,
                                            animationDelay: `${Math.random() * 3}s`,
                                            animationDuration: `${3 + Math.random() * 2}s`
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8 rounded-xl shadow-lg border border-gray-700 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                            {/* Contenido principal */}
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                                    <i className="fi fi-ss-phone-call mr-3 text-[#25a86b] transform transition-transform duration-300 hover:scale-110"></i>
                                    Información de Contacto
                                </h3>
                                <p className="text-gray-300 mb-8">
                                    Estamos aquí para ayudarte a crear la página web perfecta para tu negocio.
                                    Contáctanos por cualquiera de estos medios:
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4 p-4 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                                        <div className="w-12 h-12 bg-[#25a86b] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg hover:shadow-[#25a86b]/30 transition-shadow">
                                            <i className="fi fi-ss-envelope text-white text-lg"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-white">Email</h4>
                                            <p className="text-gray-300">info@dogmacode.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4 p-4 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                                        <div className="w-12 h-12 bg-[#25a86b] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg hover:shadow-[#25a86b]/30 transition-shadow">
                                            <i className="fi fi-ss-phone-call text-white text-lg"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-white">Teléfono</h4>
                                            <p className="text-gray-300">+502 4750-7745</p>
                                            <p className="text-gray-300">WhatsApp: +502 4750-7745</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4 p-4 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                                        <div className="w-12 h-12 bg-[#25a86b] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg hover:shadow-[#25a86b]/30 transition-shadow">
                                            <i className="fi fi-ss-marker text-white text-lg"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-white">Ubicación</h4>
                                            <p className="text-gray-300">Ciudad de Guatemala</p>
                                            <p className="text-gray-300">Guatemala, CA</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4 p-4 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                                        <div className="w-12 h-12 bg-[#25a86b] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg hover:shadow-[#25a86b]/30 transition-shadow">
                                            <i className="fi fi-ss-clock text-white text-lg"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-white">Horario</h4>
                                            <p className="text-gray-300">Lunes - Viernes: 8:00 AM - 6:00 PM</p>
                                            <p className="text-gray-300">Sábados: 9:00 AM - 2:00 PM</p>
                                        </div>                                </div>
                                </div>                            {/* Línea separadora */}
                                <div className="my-8 border-t border-gray-600"></div>

                                {/* Call to Action integrado con fondo verde */}
                                <div className="bg-[#25a86b] p-6 rounded-lg text-center hover:bg-[#1a8a54] transform hover:scale-105 transition-all duration-300">
                                    <h4 className="text-xl font-bold text-white mb-4">
                                        ¿Prefieres hablar directo?
                                    </h4>
                                    <p className="text-green-100 mb-6">
                                        Escríbenos por WhatsApp cuando gustes. Respuesta típica en menos de 2 h en horario hábil.
                                    </p>
                                    <a
                                        href="https://wa.me/50247507745"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center bg-white text-[#25a86b] px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-300"
                                    >
                                        <i className="fi fi-brands-whatsapp mr-2 text-lg"></i>
                                        Chatear por WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>                </div>
            </div>
        </div>
    </section>
    );
};

export default Contacto;
