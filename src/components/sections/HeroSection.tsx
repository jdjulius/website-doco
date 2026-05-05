import type React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const HeroSection: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.1, // Para el hero, activamos con menos threshold ya que es la primera sección
                rootMargin: '0px 0px -20px 0px'
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const handleVerPlanes = () => {
        // Si ya estamos en la página de planes, solo hacer scroll
        if (location.pathname === '/planes') {
            const planesSection = document.getElementById('planes');
            if (planesSection) {
                planesSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Si estamos en otra página, navegar a planes y luego hacer scroll
            navigate('/planes');
            setTimeout(() => {
                const planesSection = document.getElementById('planes');
                if (planesSection) {
                    planesSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    };

    return (
        <section id="inicio" ref={sectionRef} className="pt-16 min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 relative overflow-hidden flex items-center">
            {/* Efectos de fondo avanzados */}
            <div className="absolute inset-0">
                {/* Grid pattern animado */}
                <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full animate-pulse" style={{
                        backgroundImage: 'radial-gradient(circle at 2px 2px, #25a86b 2px, transparent 0)',
                        backgroundSize: '60px 60px',
                        animation: 'grid-move 20s linear infinite'
                    }}></div>
                </div>

                {/* Gradientes dinámicos múltiples */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute top-1/4 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
                <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "4s" }}></div>
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#25a86b]/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "6s" }}></div>

                {/* Líneas geométricas dinámicas */}
                <div className="absolute inset-0 opacity-15">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="line-gradient-hero" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{ stopColor: "#25a86b", stopOpacity: 0 }} />
                                <stop offset="50%" style={{ stopColor: "#25a86b", stopOpacity: 0.6 }} />
                                <stop offset="100%" style={{ stopColor: "#25a86b", stopOpacity: 0 }} />
                            </linearGradient>
                            <linearGradient id="diagonal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: "#25a86b", stopOpacity: 0 }} />
                                <stop offset="50%" style={{ stopColor: "#25a86b", stopOpacity: 0.4 }} />
                                <stop offset="100%" style={{ stopColor: "#25a86b", stopOpacity: 0 }} />
                            </linearGradient>
                        </defs>
                        <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="url(#line-gradient-hero)" strokeWidth="2" className="animate-pulse" />
                        <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="url(#line-gradient-hero)" strokeWidth="2" className="animate-pulse" style={{ animationDelay: "1s" }} />
                        <line x1="20%" y1="0%" x2="80%" y2="100%" stroke="url(#diagonal-gradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: "3s" }} />
                        <line x1="80%" y1="0%" x2="20%" y2="100%" stroke="url(#diagonal-gradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: "5s" }} />
                    </svg>
                </div>

                {/* Partículas flotantes avanzadas */}
                <div className="absolute inset-0 opacity-20">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 5}s`,
                                animationDuration: `${3 + Math.random() * 4}s`
                            }}
                        >
                            {i % 3 === 0 ? (
                                <div className="w-3 h-3 bg-[#25a86b]/60 rounded-full"></div>
                            ) : i % 3 === 1 ? (
                                <div className="w-2 h-2 bg-purple-400/60 rounded-full"></div>
                            ) : (
                                <div className="w-1 h-1 bg-blue-400/60 rounded-full"></div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Código binario animado de fondo */}
                <div className="absolute inset-0 opacity-5 text-[#25a86b] text-xs font-mono overflow-hidden">
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute whitespace-nowrap animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${4 + Math.random() * 2}s`
                            }}
                        >
                            {Math.random().toString(2).substr(2, 8)}
                        </div>
                    ))}
                </div>
            </div>

            {/* Contenido principal */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Columna izquierda - Contenido textual */}
                    <div className={`text-left transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                        {/* Badge superior */}
                        <div className={`inline-flex items-center px-4 py-2 rounded-full bg-[#25a86b]/20 border border-[#25a86b]/30 text-[#25a86b] text-sm font-medium mb-6 backdrop-blur-sm transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.1s' : '0s' }}>
                            <span className="w-2 h-2 bg-[#25a86b] rounded-full mr-2 animate-pulse"></span>
                            <i className="fi fi-ss-rocket text-[#25a86b] mr-2"></i> Soluciones Web Profesionales
                        </div>

                        {/* Título principal con efectos */}
                        <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.2s' : '0s' }}>
                            <span className="text-[#2f3240] block mb-2">
                                Páginas web
                            </span>
                            <span className="bg-gradient-to-r from-[#25a86b] via-[#1fa876] to-[#25a86b] bg-clip-text text-transparent block">
                                profesionales
                            </span>
                        </h1>

                        {/* Precio destacado */}
                        <div className={`inline-flex items-center gap-3 bg-[#25a86b]/10 border border-[#25a86b]/30 rounded-2xl px-5 py-3 mb-6 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.35s' : '0s' }}>
                            <span className="text-3xl font-bold text-[#25a86b]">Desde $299</span>
                            <span className="text-gray-500 font-medium">· pago único · hosting incluido</span>
                        </div>

                        {/* Descripción mejorada */}
                        <p className={`text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                            Creamos páginas web <span className="text-[#25a86b] font-semibold">modernas y profesionales</span> que
                            impulsan tu negocio al siguiente nivel. Tu éxito digital comienza aquí.
                        </p>                        {/* Stats rápidos */}
                        <div className={`grid grid-cols-3 gap-6 mb-8 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.5s' : '0s' }}>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#25a86b] mb-1">5+</div>
                                <div className="text-sm text-gray-500">Años de Experiencia</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#25a86b] mb-1">100+</div>
                                <div className="text-sm text-gray-500">Proyectos Exitosos</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#25a86b] mb-1">24/7</div>
                                <div className="text-sm text-gray-500">Soporte Técnico</div>
                            </div>
                        </div>

                        {/* Botones de acción mejorados */}
                        <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.6s' : '0s' }}>
                            <button
                                onClick={handleVerPlanes}
                                className="group bg-gradient-to-r from-[#25a86b] to-[#1fa876] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-[#1fa876] hover:to-[#25a86b] hover:shadow-xl hover:shadow-[#25a86b]/25 transform hover:-translate-y-1 transition-all duration-300 text-center cursor-pointer flex items-center justify-center"
                            >
                                <i className="fi fi-ss-credit-card mr-3 text-white"></i>
                                Ver Nuestros Planes
                                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                            <a
                                href="/portafolio"
                                className="group border-2 border-[#25a86b] text-[#25a86b] px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#25a86b] hover:text-white hover:shadow-xl hover:shadow-[#25a86b]/30 hover:border-[#1fa876] transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 text-center flex items-center justify-center backdrop-blur-sm focus:ring-4 focus:ring-[#25a86b]/20 focus:bg-[#25a86b] focus:text-white"
                            >
                                <i className="fi fi-ss-folder mr-3 text-[#25a86b] group-hover:text-white group-focus:text-white"></i>
                                Ver Portafolio
                                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Columna derecha - Terminal de código dinámico */}
                    <div className={`relative lg:block transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.7s' : '0s' }}>
                        <div className="relative max-w-lg ml-auto mr-0 lg:mr-4 xl:mr-8 transform translate-x-8 lg:translate-x-12">

                            {/* Terminal simulado */}
                            <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700 transform hover:scale-105 transition-all duration-500">
                                {/* Barra del terminal */}
                                <div className="bg-gray-800 px-4 py-3 flex items-center gap-2 border-b border-gray-700">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                                    </div>
                                    <div className="text-gray-400 text-sm font-mono ml-2">
                                        ~/dogmacode/create-awesome-website
                                    </div>
                                </div>

                                {/* Contenido del terminal */}
                                <div className="p-6 h-80 overflow-hidden bg-gray-900 font-mono text-sm">
                                    {/* Líneas de código animadas */}
                                    <div className="space-y-2 text-green-400">
                                        <div className="animate-pulse">
                                            <span className="text-blue-400">$</span> npm create dogma-website
                                        </div>
                                        <div className="animate-pulse text-gray-500" style={{ animationDelay: "0.5s" }}>
                                            ✓ Initializing project...
                                        </div>
                                        <div className="animate-pulse text-yellow-400" style={{ animationDelay: "1s" }}>
                                            ⚡ Installing dependencies...
                                        </div>
                                        <div className="animate-pulse text-purple-400" style={{ animationDelay: "1.5s" }}>
                                            🎨 Setting up modern design...
                                        </div>
                                        <div className="animate-pulse text-cyan-400" style={{ animationDelay: "2s" }}>
                                            � Configuring responsive layout...
                                        </div>
                                        <div className="animate-pulse text-green-400" style={{ animationDelay: "2.5s" }}>
                                            🚀 Optimizing for performance...
                                        </div>
                                        <div className="animate-pulse text-pink-400" style={{ animationDelay: "3s" }}>
                                            ✨ Adding awesome features...
                                        </div>
                                        <div className="animate-pulse text-orange-400" style={{ animationDelay: "3.5s" }}>
                                            🔒 Implementing security...
                                        </div>
                                        <div className="animate-pulse text-green-500 font-bold" style={{ animationDelay: "4s" }}>
                                            ✅ Website ready to launch!
                                        </div>
                                    </div>

                                    {/* Cursor parpadeante */}
                                    <div className="mt-4">
                                        <span className="text-blue-400">$</span>
                                        <span className="animate-pulse bg-green-400 text-gray-900 ml-1 px-1">█</span>
                                    </div>
                                </div>
                            </div>

                            {/* Partículas de código */}
                            {(['</', '{ }', '/>', '===', '=>', '( )', '[ ]', '++']).map((symbol, i) => (
                                <div
                                    key={i}
                                    className="absolute text-[#25a86b]/30 font-mono text-xs animate-ping"
                                    style={{
                                        left: `${Math.random() * 100}%`,
                                        top: `${Math.random() * 100}%`,
                                        animationDelay: `${Math.random() * 3}s`,
                                        animationDuration: '2s'
                                    }}
                                >
                                    {symbol}
                                </div>
                            ))}

                            {/* Efecto de resplandor */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#25a86b]/20 via-transparent to-purple-500/20 rounded-2xl blur-xl -z-10 animate-pulse"></div>
                        </div>
                    </div>
                </div>


            </div>

        </section>
    );
};

export default HeroSection;
