import type React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
            {/* Efectos de fondo modernos similares a WhyWorkingWithUs */}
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
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#25a86b]/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "4s"}}></div>
                
                {/* Líneas geométricas */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="line-gradient-footer" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                                <stop offset="50%" style={{stopColor: "#25a86b", stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                            </linearGradient>
                        </defs>
                        <line x1="0%" y1="20%" x2="100%" y2="20%" stroke="url(#line-gradient-footer)" strokeWidth="1" className="animate-pulse" />
                        <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="url(#line-gradient-footer)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1s"}} />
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
            {/* Sección principal del footer */}
            <div className="relative py-16 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Columna 1: Información de la empresa */}
                        <div className="lg:col-span-1">
                            <div className="mb-6">
                                <div className="flex flex-col">
                                    <h1 className="text-3xl font-bold leading-tight mb-4">
                                        <span className="text-[#bbbbbbb]">Dogma</span>
                                        <span className="text-[#25a86b]">Code</span>
                                    </h1>
                                </div>
                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    Más de 5 años creando soluciones web profesionales que impulsan el crecimiento de tu negocio. Tu socio estratégico en el mundo digital.
                                </p>                                {/* Redes sociales */}
                                <div className="flex space-x-4">
                                    <a href="https://facebook.com/qualyzer" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#1877f2] text-white rounded-full flex items-center justify-center hover:bg-[#166fe5] transition-colors group" title="Facebook">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                        </svg>
                                    </a>
                                    <a href="https://linkedin.com/company/qualyzer" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#0077b5] text-white rounded-full flex items-center justify-center hover:bg-[#005885] transition-colors group" title="LinkedIn">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    </a>
                                    <a href="https://instagram.com/qualyzer" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-full flex items-center justify-center hover:opacity-80 transition-opacity group" title="Instagram">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                        </svg>
                                    </a>
                                    <a href="https://qualyzer.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#25a86b] text-white rounded-full flex items-center justify-center hover:bg-[#1fa876] transition-colors group" title="Sitio Web">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Columna 2: Servicios */}
                        <div>
                            <h4 className="text-2xl font-semibold mb-6 text-[#25a86b]">Nuestros Servicios</h4>
                            <ul className="space-y-3 text-gray-300">
                                <li><a href="#servicios" className="hover:text-[#25a86b] transition-colors flex items-center">
                                    <i className="fi fi-ss-globe text-sm mr-2"></i>
                                    Diseño Web Personalizado
                                </a></li>
                                <li><a href="#servicios" className="hover:text-[#25a86b] transition-colors flex items-center">
                                    <i className="fi fi-ss-shopping-cart text-sm mr-2"></i>
                                    Tiendas Online
                                </a></li>
                                <li><a href="#servicios" className="hover:text-[#25a86b] transition-colors flex items-center">
                                    <i className="fi fi-ss-mobile text-sm mr-2"></i>
                                    Aplicaciones Móviles
                                </a></li>
                                <li><a href="#servicios" className="hover:text-[#25a86b] transition-colors flex items-center">
                                    <i className="fi fi-ss-search text-sm mr-2"></i>
                                    SEO y Marketing Digital
                                </a></li>
                                <li><a href="#servicios" className="hover:text-[#25a86b] transition-colors flex items-center">
                                    <i className="fi fi-ss-headset text-sm mr-2"></i>
                                    Soporte y Mantenimiento
                                </a></li>
                            </ul>
                        </div>

                        {/* Columna 3: Enlaces útiles */}
                        <div>
                            <h4 className="text-2xl font-semibold mb-6 text-[#25a86b]">Empresa</h4>
                            <ul className="space-y-3 text-gray-300">
                                <li><a href="#beneficios" className="hover:text-[#25a86b] transition-colors">Nuestros Beneficios</a></li>
                                <li><a href="#nuestro-proceso" className="hover:text-[#25a86b] transition-colors">Nuestro Proceso</a></li>
                                <li><a href="#tecnologias" className="hover:text-[#25a86b] transition-colors">Tecnologías</a></li>
                                <li><a href="#nuestro-impacto" className="hover:text-[#25a86b] transition-colors">Nuestro Impacto</a></li>
                                <li><a href="#partners" className="hover:text-[#25a86b] transition-colors">Aliados</a></li>
                                <li><a href="#portafolio" className="hover:text-[#25a86b] transition-colors">Portafolio</a></li>
                                <li><a href="#planes" className="hover:text-[#25a86b] transition-colors">Planes y Precios</a></li>
                            </ul>
                        </div>

                        {/* Columna 4: Información de contacto */}
                        <div>
                            <h4 className="text-2xl font-semibold mb-6 text-[#25a86b]">Contacto</h4>
                            <div className="space-y-4 text-gray-300">
                                <div className="flex items-start">
                                    <i className="fi fi-ss-marker text-[#25a86b] text-lg mr-3 mt-1"></i>
                                    <div>
                                        <p className="font-medium">Oficina Principal</p>
                                        <p className="text-sm">Ciudad de Guatemala, Guatemala</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <i className="fi fi-ss-phone-call text-[#25a86b] text-lg mr-3"></i>
                                    <div>
                                        <p className="font-medium">WhatsApp</p>
                                        <a href="https://wa.me/50212345678" className="text-sm hover:text-[#25a86b] transition-colors">+502 1234-5678</a>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <i className="fi fi-ss-envelope text-[#25a86b] text-lg mr-3"></i>
                                    <div>
                                        <p className="font-medium">Email</p>
                                        <a href="mailto:info@qualyzer.com" className="text-sm hover:text-[#25a86b] transition-colors">info@dogmacode.com</a>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <i className="fi fi-ss-clock text-[#25a86b] text-lg mr-3"></i>
                                    <div>
                                        <p className="font-medium">Horario</p>
                                        <p className="text-sm">Lunes - Viernes: 8:00 AM - 6:00 PM</p>
                                        <p className="text-sm">Sábados: 9:00 AM - 2:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA en el footer */}
                            <div className="mt-6">
                                <a href="#contacto" className="inline-block bg-[#25a86b] text-white px-6 py-3 rounded-lg hover:bg-[#1fa876] transition-colors font-medium">
                                    Solicitar Cotización
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer bottom - Sección verde */}
            <div className="relative py-8 bg-[#25a86b] z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
                        {/* Logo y derechos */}
                        <div className="flex flex-col md:flex-row items-center gap-4">
                            <div className="flex items-center gap-3">
                                <img
                                    src="/logo-dcode.png"
                                    alt="DogmaCode"
                                    className="w-12 h-12 object-contain filter brightness-0 invert"
                                />
                                <div className="text-white">
                                    <h4 className="font-bold text-lg">DogmaCode</h4>
                                    <p className="text-sm text-green-100">Web Solutions</p>
                                </div>
                            </div>
                            <div className="hidden md:block w-px h-12 bg-green-300 mx-4"></div>
                            <div className="text-white text-sm text-center md:text-left">
                                <p>&copy; {currentYear} DogmaCode. Todos los derechos reservados.</p>
                            </div>
                        </div>

                        {/* Enlaces legales */}
                        <div className="relative z-20 flex flex-wrap justify-center lg:justify-end gap-4 lg:gap-6 text-white text-sm">
                            <a 
                                href="/privacidad" 
                                className="relative z-30 hover:text-green-100 transition-colors flex items-center gap-1 cursor-pointer pointer-events-auto"
                                style={{ pointerEvents: 'auto' }}
                            >
                                <i className="fi fi-ss-shield text-xs"></i>
                                Política de Privacidad
                            </a>
                            <a 
                                href="/terminos" 
                                className="relative z-30 hover:text-green-100 transition-colors flex items-center gap-1 cursor-pointer pointer-events-auto"
                                style={{ pointerEvents: 'auto' }}
                            >
                                <i className="fi fi-ss-document text-xs"></i>
                                Términos de Servicio
                            </a>
                            <a 
                                href="/cookies" 
                                className="relative z-30 hover:text-green-100 transition-colors flex items-center gap-1 cursor-pointer pointer-events-auto"
                                style={{ pointerEvents: 'auto' }}
                            >
                                <i className="fi fi-ss-cookie text-xs"></i>
                                Cookies
                            </a>
                            <a 
                                href="#contacto" 
                                className="relative z-30 hover:text-green-100 transition-colors flex items-center gap-1 cursor-pointer pointer-events-auto"
                                style={{ pointerEvents: 'auto' }}
                            >
                                <i className="fi fi-ss-headset text-xs"></i>
                                Soporte
                            </a>
                        </div>
                    </div>

                    {/* Línea separadora y mensaje adicional */}
                    <div className="relative z-10 mt-6 pt-6 border-t border-green-300">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                            <p className="text-white text-sm">
                                <span className="font-medium">¿Listo para llevar tu negocio al siguiente nivel?</span>
                                <span className="text-green-100 ml-2">Contáctanos hoy mismo.</span>
                            </p>
                            <div className="relative z-20 flex items-center gap-4">
                                <a 
                                    href="https://wa.me/50212345678" 
                                    className="relative z-30 bg-white text-[#25a86b] px-4 py-2 rounded-full text-sm font-medium hover:bg-green-50 transition-colors flex items-center gap-2 cursor-pointer pointer-events-auto"
                                    style={{ pointerEvents: 'auto' }}
                                >
                                    <i className="fi fi-brands-whatsapp"></i>
                                    WhatsApp
                                </a>
                                <a 
                                    href="#contacto" 
                                    className="relative z-30 border border-white text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-[#25a86b] transition-colors cursor-pointer pointer-events-auto"
                                    style={{ pointerEvents: 'auto' }}
                                >
                                    Cotizar Proyecto
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
