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
            description: "Sitios web profesionales que transforman visitantes en clientes y generan resultados medibles para tu negocio.",
            icon: "fi fi-ss-trophy"
        },
        {
            title: "Soporte 24/7",
            description: "Mantenimiento continuo, actualizaciones de seguridad y soporte técnico inmediato para tu sitio web",
            icon: "fi fi-ss-headset"
        },
        {
            title: "Garantía de Calidad",
            description: "Sitios web optimizados para SEO, velocidad de carga y conversiones garantizadas",
            icon: "fi fi-ss-shield"
        },
        {
            title: "Comunicación Clara",
            description: "Reportes semanales de progreso y acceso directo a tu equipo de desarrollo",
            icon: "fi fi-ss-comment"
        },
        {
            title: "Equipo Especializado",
            description: "Desarrolladores full-stack, diseñadores UX/UI y especialistas en marketing digital",
            icon: "fi fi-ss-users"
        },
        {
            title: "Metodología Ágil",
            description: "Entrega de tu sitio web funcional en 2-4 semanas con actualizaciones constantes",
            icon: "fi fi-ss-refresh"
        }
    ];

    return (
        <section id="beneficios" ref={sectionRef} className="py-20 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                    <h2 className={`font-bold text-white mb-6 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ fontSize: '60px', lineHeight: '1.1', animationDelay: isVisible ? '0.2s' : '0s' }}>
                        ¿Porque trabajar con
                        <span className="block text-[#25a86b]">DogmaCode?</span>
                    </h2>
                    <p className={`text-lg text-gray-300 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Somos más que una agencia de desarrollo web. Combinamos experiencia técnica, diseño innovador y estrategia digital para crear sitios web que impulsan el crecimiento real de tu negocio con resultados medibles.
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
                            <div className={`benefit-icon flex items-center justify-center mx-auto mb-3 sm:mb-4 transform transition-transform duration-300 hover:scale-110 }`}>
                                <i className={`${feature.icon} text-2xl sm:text-3xl lg:text-4xl text-[#25a86b] transition-all duration-300 hover:text-[#1a8a54]}`} style={{ animationDelay: isVisible ? `${0.8 + index * 0.1}s` : '0s' }}></i>
                            </div>
                            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-white mb-2 sm:mb-3 transition-all duration-300 hover:text-[#25a86b]">{feature.title}</h3>
                            <p className={`text-xs sm:text-sm lg:text-base text-gray-300 transition-all duration-300 hover:text-gray-200 ${isVisible ? 'animate-shimmer' : ''}`} style={{ animationDelay: isVisible ? `${1.0 + index * 0.1}s` : '0s' }}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Beneficios;
