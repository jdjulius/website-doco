import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const CaracteristicasPaginasWeb: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeFeature, setActiveFeature] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('caracteristicas_paginas_web');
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
            icon: "💻",
            title: "Diseño profesional",
            description: "Contamos con diseños impresionantes, que harán un GRAN web site.",
            color: "#25a86b"
        },
        {
            id: 2,
            icon: "📱",
            title: "Web responsive",
            description: "Compatible con dispositivos móviles, siempre se adaptará y se verá bien.",
            color: "#25a86b"
        },
        {
            id: 3,
            icon: "📝",
            title: "Editor web",
            description: "Potente editor, realiza cambios en segundos, sin necesidad de programar.",
            color: "#25a86b"
        },
        {
            id: 4,
            icon: "💬",
            title: "Botones de chat",
            description: "Permite que te escriban directamente a tu WhatsApp o Messenger.",
            color: "#25a86b"
        },
        {
            id: 5,
            icon: "🔗",
            title: "Links redes",
            description: "Comparte tus perfiles de redes sociales desde tu web y mantente en conexión.",
            color: "#25a86b"
        },
        {
            id: 6,
            icon: "📧",
            title: "Formulario de contacto",
            description: "Podrán contactarte directamente desde tu web llenando los campos que necesites.",
            color: "#25a86b"
        },
        {
            id: 7,
            icon: "🖼️",
            title: "Galería",
            description: "Con la galería de imágenes podrás mostrar lo más relevante y hermoso de tu negocio.",
            color: "#25a86b"
        },
        {
            id: 8,
            icon: "🗺️",
            title: "Google map",
            description: "Geolocaliza tu ubicación por medio de Google maps, para que puedan ubicarte.",
            color: "#25a86b"
        },
        {
            id: 9,
            icon: "📸",
            title: "Imágenes de stock",
            description: "Si no cuentas con imágenes, nosotros te proporcionamos de nuestro amplio surtido de Stock.",
            color: "#25a86b"
        }
    ];

    return (
        <section id="caracteristicas-paginas-web" ref={sectionRef} className="relative py-24 bg-[#1a1a1a] overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Partículas flotantes */}
                <div className="absolute inset-0 opacity-10">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-[#25a86b] rounded-full animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${2 + Math.random() * 2}s`
                            }}
                        />
                    ))}
                </div>
                
                {/* Gradientes de fondo */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#25a86b]/3 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'linear-gradient(#25a86b 1px, transparent 1px), linear-gradient(90deg, #25a86b 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header principal */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                        Características{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                            páginas web
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Conoce las principales características de todos nuestros paquetes.
                    </p>
                </div>

                {/* Grid de características */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`
                                group relative transition-all duration-700
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                            `}
                            style={{
                                animationDelay: isVisible ? `${400 + index * 150}ms` : '0s',
                            }}
                            onMouseEnter={() => setActiveFeature(index)}
                            onMouseLeave={() => setActiveFeature(null)}
                        >
                            {/* Card principal */}
                            <div className={`
                                relative bg-gradient-to-br from-[#2a2a2a]/80 to-[#1a1a1a]/60 backdrop-blur-lg 
                                rounded-2xl p-8 border border-gray-700/50 hover:border-[#25a86b]/40
                                transition-all duration-500 cursor-pointer h-full
                                hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#25a86b]/10
                                ${activeFeature === index ? 'scale-105 -translate-y-2 shadow-2xl shadow-[#25a86b]/10 border-[#25a86b]/40' : ''}
                            `}>
                                {/* Icono principal */}
                                <div className="text-center mb-6">
                                    <div className={`
                                        w-16 h-16 mx-auto bg-gradient-to-br from-[#25a86b]/20 to-[#25a86b]/10 
                                        rounded-xl flex items-center justify-center mb-4
                                        transition-all duration-300 group-hover:scale-110 group-hover:bg-[#25a86b]/30
                                        ${activeFeature === index ? 'animate-pulse bg-[#25a86b]/30' : ''}
                                    `}>
                                        <span className="text-3xl">{feature.icon}</span>
                                    </div>
                                </div>

                                {/* Título */}
                                <h3 className={`
                                    text-xl font-bold text-center mb-4 transition-colors duration-300
                                    ${activeFeature === index ? 'text-[#25a86b]' : 'text-white'}
                                `}>
                                    {feature.title}
                                </h3>

                                {/* Descripción */}
                                <p className="text-gray-300 leading-relaxed text-center group-hover:text-white transition-colors duration-300">
                                    {feature.description}
                                </p>

                                {/* Indicador de hover */}
                                <div className={`
                                    absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] 
                                    rounded-b-2xl transition-all duration-300 transform origin-left
                                    ${activeFeature === index ? 'scale-x-100' : 'scale-x-0'}
                                `}></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1800ms'}}>
                    <div className="inline-block bg-gradient-to-r from-[#25a86b]/10 to-[#1a8a54]/10 rounded-2xl p-8 border border-[#25a86b]/20">
                        <h3 className="text-3xl font-bold text-white mb-4">
                            ¿Listo para crear tu página web profesional?
                        </h3>
                        <p className="text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Obtén todas estas características y más en tu nuevo sitio web. Cotiza ahora y transforma tu presencia digital.
                        </p>
                        <button className="bg-gradient-to-r from-[#ff6b35] to-[#f7931e] hover:from-[#f7931e] hover:to-[#ff6b35] text-white font-semibold px-12 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 hover:shadow-orange-500/25 text-lg">
                            Cotiza ahora!
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaracteristicasPaginasWeb;
