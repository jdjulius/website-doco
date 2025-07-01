import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView, trackButtonClick } from '../../utils/analytics';

const Beneficios: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Track when section becomes visible
                    trackSectionView('beneficios');
                }
            },
            {
                threshold: 0.2, // Se activa cuando el 20% de la sección es visible
                rootMargin: '0px 0px -50px 0px' // Se activa un poco antes de que llegue al borde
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

    const handleBenefitClick = (benefitTitle: string) => {
        trackButtonClick('benefit_card', benefitTitle);
    };

    const features = [
        {
            title: "Experiencia Comprobada",
            description: "Desarrollando sitios web que impulsan negocios y generan resultados reales.",
            icon: "fi fi-ss-trophy"
        },
        {
            title: "Soporte 24/7",
            description: "Estamos disponibles cuando nos necesites, sin excepciones",
            icon: "fi fi-ss-headset"
        },
        {
            title: "Garantía de Calidad",
            description: "Respaldamos nuestro trabajo con garantías de satisfacción",
            icon: "fi fi-ss-shield"
        },
        {
            title: "Comunicación Clara",
            description: "Te mantenemos informado en cada etapa del proceso",
            icon: "fi fi-ss-comment"
        },
        {
            title: "Equipo Especializado",
            description: "Desarrolladores y diseñadores expertos en tu industria",
            icon: "fi fi-ss-users"
        },
        {
            title: "Metodología Ágil",
            description: "Desarrollo iterativo con entregas frecuentes y feedback continuo",
            icon: "fi fi-ss-refresh"
        }
    ];

    return (
        <section id="beneficios" ref={sectionRef} className="py-20 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                    <h2 className={`text-5xl md:text-6xl font-bold text-white mb-6 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.2s' : '0s' }}>
                        ¿Porque trabajar con
                        <span className="block text-[#24bd89]">DogmaCode?</span>
                    </h2>
                    <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Descubre las ventajas de trabajar con DogmaCode y cómo podemos impulsar tu negocio digital
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-16">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className={`benefit-card text-center p-4 sm:p-6 rounded-xl hover:shadow-xl hover:bg-gray-800/30 transition-all duration-500 hover:scale-105 transform hover:-translate-y-2 cursor-pointer ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}
                            style={{ animationDelay: isVisible ? `${0.6 + index * 0.1}s` : '0s' }}
                            onClick={() => handleBenefitClick(feature.title)}
                        >
                            <div className={`benefit-icon flex items-center justify-center mx-auto mb-3 sm:mb-4 transform transition-transform duration-300 hover:scale-110 ${isVisible ? 'animate-pulse-icon' : ''}`}>
                                <i className={`${feature.icon} text-2xl sm:text-3xl lg:text-4xl text-[#24bd89] transition-all duration-300 hover:text-[#1fa876] ${isVisible ? 'animate-glow' : ''}`} style={{ animationDelay: isVisible ? `${0.8 + index * 0.1}s` : '0s' }}></i>
                            </div>
                            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-white mb-2 sm:mb-3 transition-all duration-300 hover:text-[#24bd89]">{feature.title}</h3>
                            <p className={`text-xs sm:text-sm lg:text-base text-gray-300 transition-all duration-300 hover:text-gray-200 ${isVisible ? 'animate-shimmer' : ''}`} style={{ animationDelay: isVisible ? `${1.0 + index * 0.1}s` : '0s' }}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Beneficios;
