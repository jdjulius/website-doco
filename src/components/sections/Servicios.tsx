import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView, trackServiceInterest } from '../../utils/analytics';

const Servicios: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('servicios');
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

    const handleServiceClick = (serviceName: string) => {
        trackServiceInterest(serviceName);
    };

    const services = [
        {
            title: "Diseño Web",
            description: "Diseños modernos y atractivos que convierten visitantes en clientes",
            icon: "fi fi-ss-palette"
        },
        {
            title: "Desarrollo Frontend",
            description: "Interfaces interactivas con las últimas tecnologías web",
            icon: "fi fi-ss-laptop"
        },
        {
            title: "E-commerce",
            description: "Tiendas online completas con sistemas de pago integrados",
            icon: "fi fi-ss-shopping-cart"
        },
        {
            title: "SEO Optimización",
            description: "Optimización para motores de búsqueda y mayor visibilidad",
            icon: "fi fi-ss-search"
        },
        {
            title: "Hosting & Dominio",
            description: "Hosting confiable y gestión completa de dominios",
            icon: "fi fi-ss-globe"
        },
        {
            title: "Mantenimiento",
            description: "Soporte técnico continuo y actualizaciones regulares",
            icon: "fi fi-ss-settings"
        }
    ];

    return (
        <section id="servicios" ref={sectionRef} className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                    <h2 className={`font-bold mb-4 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ fontSize: '60px', lineHeight: '1.1', animationDelay: isVisible ? '0.2s' : '0s' }}>
                        <span className="text-gray-900">Nuestros</span>
                        <span className="block text-[#25a86b]">Servicios</span>
                    </h2>
                    <p className={`text-lg text-gray-600 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Desde el diseño hasta el lanzamiento y más allá, ofrecemos soluciones web integrales que transforman tu presencia digital. Cada servicio está diseñado para maximizar y acelerar el crecimiento de tu negocio.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 justify-items-center">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className={`bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 max-w-sm w-full hover:scale-105 hover:-translate-y-2 cursor-pointer ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}
                            style={{ animationDelay: isVisible ? `${0.6 + index * 0.1}s` : '0s' }}
                            onClick={() => handleServiceClick(service.title)}
                        >
                            <div className={`mb-3 sm:mb-4 text-center transition-all duration-300 }`}>
                                <i className={`${service.icon} text-2xl sm:text-3xl lg:text-4xl text-[#25a86b] transition-all duration-300 hover:scale-110 }`} style={{ animationDelay: isVisible ? `${0.8 + index * 0.1}s` : '0s' }}></i>
                            </div>
                            <h3 className="text-sm sm:text-lg lg:text-xl font-semibold mb-2 sm:mb-3 text-[#2f3240] text-center transition-all duration-300 hover:text-[#25a86b]">{service.title}</h3>
                            <p className={`text-xs sm:text-sm lg:text-base text-[#2f3240] text-center transition-all duration-300 ${isVisible ? 'animate-shimmer' : ''}`} style={{ animationDelay: isVisible ? `${1.0 + index * 0.1}s` : '0s' }}>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Servicios;
