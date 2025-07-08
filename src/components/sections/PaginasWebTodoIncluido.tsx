import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const PaginasWebTodoIncluido: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('paginas_web_todo_incluido');
                }
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px -50px 0px'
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

    const features = [
        {
            id: 1,
            icon: "🌐",
            title: "Tu nombre en Internet",
            description: "Te brindamos tu Dominio, ideal para tu negocio con la mejor tecnología disponible.",
            features: ["Registro de dominio", "DNS optimizado", "Configuración automática", "Soporte 24/7"]
        },
        {
            id: 2,
            icon: "💾",
            title: "Alojamiento Web",
            description: "Potente web hosting con tecnología de última generación, 100% estable y escalable.",
            features: ["SSD de alta velocidad", "CDN global", "SSL gratuito", "Backups automáticos"]
        },
        {
            id: 3,
            icon: "📧",
            title: "Correo corporativo",
            description: "Tus propios emails con el nombre de tu empresa, profesionales y seguros.",
            features: ["Email personalizado", "Anti-spam avanzado", "Calendario integrado", "Almacenamiento ilimitado"]
        }
    ];

    return (
        <section id="paginas-web-todo-incluido" ref={sectionRef} className="relative py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
            {/* Efectos de fondo modernos */}
            <div className="absolute inset-0">
                {/* Grid pattern moderno */}
                <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #25a86b 1px, transparent 0)',
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>
                
                {/* Gradientes dinámicos */}
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#25a86b]/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#25a86b]/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                <div className="absolute top-1/2 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "4s"}}></div>
                
                {/* Líneas geométricas */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="line-gradient-web" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                                <stop offset="50%" style={{stopColor: "#25a86b", stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                            </linearGradient>
                        </defs>
                        <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="url(#line-gradient-web)" strokeWidth="1" className="animate-pulse" />
                        <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="url(#line-gradient-web)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1s"}} />
                    </svg>
                </div>
                
                {/* Partículas flotantes modernas */}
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
                {/* Header principal modernizado */}
                <div className={`text-center mb-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Badge moderno */}
                    <div className="inline-flex items-center px-4 py-2 bg-[#25a86b]/10 border border-[#25a86b]/20 rounded-full mb-8 backdrop-blur-sm">
                        <span className="w-2 h-2 bg-[#25a86b] rounded-full mr-2 animate-pulse"></span>
                        <span className="text-[#25a86b] text-sm font-medium">Solución Integral</span>
                    </div>
                    
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        Páginas web{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] animate-pulse">
                            todo incluido
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Todo lo que necesitas para iniciar con tu página web profesional, 
                        <span className="text-[#25a86b] font-semibold"> sin complicaciones ni cargos ocultos</span>
                    </p>
                </div>

                {/* Grid de características principales modernizado */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`
                                group relative transition-all duration-700
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                            `}
                            style={{
                                animationDelay: isVisible ? `${600 + index * 200}ms` : '0s',
                            }}
                        >
                            {/* Card principal modernizada */}
                            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/30 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 hover:border-[#25a86b]/50 transition-all duration-500 cursor-pointer h-full group-hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-2 hover:shadow-[#25a86b]/20 overflow-hidden">
                                {/* Efecto de brillo en hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                {/* Número del servicio modernizado */}
                                <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-[#25a86b] via-[#2dd4bf] to-[#25a86b] rounded-2xl flex items-center justify-center shadow-xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                    <span className="text-white font-bold text-xl">{feature.id}</span>
                                </div>

                                {/* Icono principal modernizado */}
                                <div className="relative text-center mb-8">
                                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#25a86b]/20 to-[#25a86b]/10 rounded-3xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 border border-[#25a86b]/30">
                                        <span className="text-5xl filter drop-shadow-lg">{feature.icon}</span>
                                    </div>
                                </div>

                                {/* Título modernizado */}
                                <h3 className="text-2xl font-bold text-center mb-6 transition-all duration-300 text-white group-hover:text-[#25a86b]">
                                    {feature.title}
                                </h3>

                                {/* Descripción modernizada */}
                                <p className="text-gray-300 leading-relaxed mb-8 group-hover:text-white transition-colors duration-300 text-center">
                                    {feature.description}
                                </p>

                                {/* Features list modernizada */}
                                <div className="space-y-3">
                                    {feature.features.map((feat, featureIndex) => (
                                        <div 
                                            key={featureIndex}
                                            className="flex items-center space-x-3 text-sm text-gray-400 group-hover:text-gray-300 transition-all duration-300 hover:text-[#25a86b]"
                                        >
                                            <div className="w-2 h-2 bg-gradient-to-r from-[#25a86b] to-[#2dd4bf] rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                                            <span className="group-hover:translate-x-1 transition-transform duration-300">{feat}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Progress indicator modernizado */}
                                <div className="mt-8 pt-6 border-t border-gray-700/50">
                                    <div className="w-full bg-gray-700/30 rounded-full h-2 overflow-hidden">
                                        <div className="bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] h-2 rounded-full transition-all duration-1000 group-hover:animate-pulse" style={{width: `${(index + 1) * 33.33}%`}}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Texto descriptivo central modernizado */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    <div className="relative bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-xl rounded-3xl p-10 border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500 max-w-5xl mx-auto">
                        {/* Efecto de brillo */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#25a86b]/5 to-transparent rounded-3xl"></div>
                        
                        <p className="text-gray-300 leading-relaxed text-lg relative group-hover:text-white transition-colors duration-300">
                            Despreocúpate de cargos ocultos, todos nuestros paquetes incluyen todo lo que necesitas para tener tu 
                            <span className="text-[#25a86b] font-semibold"> Página Web en Internet</span>, nuestra experiencia de más de 
                            <span className="text-[#25a86b] font-semibold"> 12 años</span> garantizan que obtendrás un resultado increíble, 
                            profesional, en corto tiempo y a precios muy accesibles.
                        </p>
                    </div>
                </div>

                {/* Call to action modernizado */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1400ms'}}>
                    <div className="relative inline-block bg-gradient-to-br from-gray-800/60 to-gray-900/40 backdrop-blur-xl rounded-3xl p-12 border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500 group overflow-hidden">
                        {/* Efecto de brillo animado */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#25a86b]/5 to-transparent -skew-x-12 group-hover:animate-pulse"></div>
                        
                        <h3 className="text-4xl font-bold text-white mb-6 relative">
                            ¿Listo para tu{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#2dd4bf]">
                                Página Web Profesional?
                            </span>
                        </h3>
                        <p className="text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed text-lg relative">
                            Obtén todo lo necesario para tu presencia digital en un solo paquete completo.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center relative">
                            <button className="bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] hover:from-[#1a8a54] hover:to-[#25a86b] text-white font-semibold px-10 py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 hover:shadow-[#25a86b]/25 text-lg group-hover:animate-pulse">
                                Cotizar Ahora
                            </button>
                            <button className="border-2 border-[#25a86b] text-[#25a86b] hover:bg-[#25a86b] hover:text-white font-semibold px-10 py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 backdrop-blur-sm">
                                Ver Paquetes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PaginasWebTodoIncluido;
