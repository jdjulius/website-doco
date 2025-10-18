import React from 'react';

const ContactoBanner: React.FC = () => {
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
            <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black py-32 overflow-hidden">
                {/* Dynamic background effects */}
                <div className="absolute inset-0">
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
                    <div className="absolute top-1/2 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "4s" }}></div>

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
                            <line x1="0%" y1="30%" x2="100%" y2="30%" stroke="url(#line-gradient-contact)" strokeWidth="1" className="animate-pulse" />
                            <line x1="0%" y1="70%" x2="100%" y2="70%" stroke="url(#line-gradient-contact)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: "1s" }} />
                        </svg>
                    </div>

                    {/* Partículas flotantes */}
                    <div className="absolute inset-0 opacity-30">
                        {[...Array(15)].map((_, i) => (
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

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">


                        {/* Título principal más llamativo */}
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight opacity-0 translate-y-8 animate-fadeInUp">
                            <span className="text-white">¿Listo para dar el siguiente paso?</span>
                            <br />
                            <span className="text-[#25a86b]">Hablemos hoy.</span>
                            <br />
                        </h1>

                        {/* Descripción más persuasiva */}
                        <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                            <span className="text-[#25a86b] font-semibold">Transforma visitantes en ventas</span>{' '}
                            con un sitio web profesional para hacer crecer tu negocio.
                        </p>

                        {/* Botones de acción modernos */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 opacity-0 translate-y-8 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                            <a
                                href="#contacto"
                                className="bg-[#25a86b] hover:bg-[#1a8a54] text-white font-semibold px-10 py-4 rounded-lg transition-all duration-300 cursor-pointer border-none focus:outline-none focus:ring-2 focus:ring-[#25a86b]/50 focus:ring-offset-2 focus:ring-offset-gray-900 transform hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#25a86b]/25"
                            >
                                <span className="flex items-center">
                                    <i className="fi fi-ss-rocket mr-3"></i>
                                    Quiero mi sitio web ahora
                                </span>
                            </a>
                            <a
                                href="https://wa.me/50247507745"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-transparent border-2 border-gray-600 hover:border-[#25a86b] text-gray-300 hover:text-[#25a86b] font-semibold px-10 py-4 rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#25a86b]/50 focus:ring-offset-2 focus:ring-offset-gray-900 transform hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#25a86b]/20"
                            >
                                <span className="flex items-center">
                                    <i className="fi fi-brands-whatsapp mr-3"></i>
                                    Consulta gratis por WhatsApp
                                </span>
                            </a>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactoBanner;
