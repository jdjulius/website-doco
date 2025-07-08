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
        <section id="caracteristicas-paginas-web" ref={sectionRef} className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header principal */}
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                    <h2 className={`font-bold mb-4 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ fontSize: '60px', lineHeight: '1.1', animationDelay: isVisible ? '0.2s' : '0s' }}>
                        <span className="text-gray-900">Características</span>
                        <span className="block text-[#25a86b]">páginas web</span>
                    </h2>
                    <p className={`text-lg text-gray-600 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Conoce las principales características de todos nuestros paquetes. Cada elemento está diseñado para maximizar el impacto de tu presencia digital.
                    </p>
                </div>

                {/* Grid de características */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 justify-items-center">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 max-w-sm w-full hover:scale-105 hover:-translate-y-2 cursor-pointer ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}
                            style={{ animationDelay: isVisible ? `${0.6 + index * 0.1}s` : '0s' }}
                            onMouseEnter={() => setActiveFeature(index)}
                            onMouseLeave={() => setActiveFeature(null)}
                        >
                            {/* Icono principal */}
                            <div className="text-center mb-3 sm:mb-4">
                                <div className="text-2xl sm:text-3xl lg:text-4xl text-[#25a86b] transition-all duration-300 hover:scale-110">
                                    {feature.icon}
                                </div>
                            </div>

                            {/* Título */}
                            <h3 className="text-sm sm:text-lg lg:text-xl font-semibold mb-2 sm:mb-3 text-[#2f3240] text-center transition-all duration-300 hover:text-[#25a86b]">
                                {feature.title}
                            </h3>

                            {/* Descripción */}
                            <p className={`text-xs sm:text-sm lg:text-base text-[#2f3240] text-center transition-all duration-300 ${isVisible ? 'animate-shimmer' : ''}`} style={{ animationDelay: isVisible ? `${1.0 + index * 0.1}s` : '0s' }}>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaracteristicasPaginasWeb;
