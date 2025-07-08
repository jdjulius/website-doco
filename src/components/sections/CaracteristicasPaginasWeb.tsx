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
            icon: "fi fi-ss-palette",
            title: "Diseño profesional",
            description: "Contamos con diseños impresionantes, que harán un GRAN web site.",
            color: "#25a86b"
        },
        {
            id: 2,
            icon: "fi fi-ss-smartphone",
            title: "Web responsive",
            description: "Compatible con dispositivos móviles, siempre se adaptará y se verá bien.",
            color: "#25a86b"
        },
        {
            id: 3,
            icon: "fi fi-ss-edit",
            title: "Editor web",
            description: "Potente editor, realiza cambios en segundos, sin necesidad de programar.",
            color: "#25a86b"
        },
        {
            id: 4,
            icon: "fi fi-ss-comment",
            title: "Botones de chat",
            description: "Permite que te escriban directamente a tu WhatsApp o Messenger.",
            color: "#25a86b"
        },
        {
            id: 5,
            icon: "fi fi-ss-link",
            title: "Links redes",
            description: "Comparte tus perfiles de redes sociales desde tu web y mantente en conexión.",
            color: "#25a86b"
        },
        {
            id: 6,
            icon: "fi fi-ss-envelope",
            title: "Formulario de contacto",
            description: "Podrán contactarte directamente desde tu web llenando los campos que necesites.",
            color: "#25a86b"
        },
        {
            id: 7,
            icon: "fi fi-ss-picture",
            title: "Galería",
            description: "Con la galería de imágenes podrás mostrar lo más relevante y hermoso de tu negocio.",
            color: "#25a86b"
        },
        {
            id: 8,
            icon: "fi fi-ss-marker",
            title: "Google map",
            description: "Geolocaliza tu ubicación por medio de Google maps, para que puedan ubicarte.",
            color: "#25a86b"
        },
        {
            id: 9,
            icon: "fi fi-ss-camera",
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
                    <h2 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.2s' : '0s' }}>
                        <span className="text-gray-900">Características</span>
                        <span className="block text-[#25a86b]">páginas web</span>
                    </h2>
                    <p className={`text-lg text-gray-600 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Conoce las principales características de todos nuestros paquetes. Cada elemento está diseñado para maximizar el impacto de tu presencia digital.
                    </p>
                </div>

                {/* Grid de características */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 justify-items-center">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`group relative bg-white p-3 sm:p-4 lg:p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 max-w-xs sm:max-w-sm w-full hover:scale-105 hover:-translate-y-2 cursor-pointer border border-gray-100 hover:border-[#25a86b]/50 overflow-hidden hover:bg-gray-50 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}
                            style={{ animationDelay: isVisible ? `${0.6 + index * 0.1}s` : '0s' }}
                            onMouseEnter={() => setActiveFeature(index)}
                            onMouseLeave={() => setActiveFeature(null)}
                        >
                            {/* Contenido principal */}
                            <div className="relative z-10">
                                {/* Icono principal */}
                                <div className="text-center mb-2 sm:mb-3 lg:mb-4">
                                    <i className={`${feature.icon} text-xl sm:text-2xl lg:text-3xl xl:text-4xl transition-all duration-300 transform ${
                                        activeFeature === index 
                                            ? 'text-[#1a8a54] scale-125 rotate-12 drop-shadow-lg' 
                                            : 'text-[#25a86b] group-hover:scale-110 group-hover:rotate-6 group-hover:drop-shadow-md group-hover:text-[#1a8a54]'
                                    }`}></i>
                                </div>

                                {/* Título */}
                                <h3 className={`text-xs sm:text-sm lg:text-lg xl:text-xl font-semibold mb-1 sm:mb-2 lg:mb-3 text-center transition-all duration-300 ${
                                    activeFeature === index 
                                        ? 'text-[#25a86b]' 
                                        : 'text-[#2f3240] group-hover:text-[#25a86b]'
                                }`}>
                                    {feature.title}
                                </h3>

                                {/* Descripción */}
                                <p className={`text-xs sm:text-xs lg:text-sm xl:text-base text-center transition-all duration-300 leading-relaxed ${
                                    activeFeature === index 
                                        ? 'text-gray-600' 
                                        : 'text-[#2f3240] group-hover:text-gray-600'
                                } ${isVisible ? 'animate-shimmer' : ''}`} 
                                   style={{ animationDelay: isVisible ? `${1.0 + index * 0.1}s` : '0s' }}>
                                    {feature.description}
                                </p>
                            </div>

                            {/* Efecto de brillo en hover */}
                            <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                                activeFeature === index 
                                    ? 'bg-gradient-to-r from-[#25a86b]/10 via-[#25a86b]/5 to-[#25a86b]/10' 
                                    : 'bg-transparent group-hover:bg-gradient-to-r group-hover:from-[#25a86b]/5 group-hover:via-transparent group-hover:to-[#25a86b]/5'
                            }`}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaracteristicasPaginasWeb;
