import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const NuestroImpacto: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('nuestro_impacto');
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

    return (
        <section id="nuestro-impacto" ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Título de la sección */}
                <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-gray-900">Nuestro</span>
                        <span className="block text-[#24bd89]">Impacto</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Los números que reflejan nuestro compromiso y experiencia en el desarrollo web
                    </p>
                    <div className="w-24 h-1 bg-[#24bd89] mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Estadísticas */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                    {[
                        { number: '50+', label: 'Proyectos', sublabel: 'Completados' },
                        { number: '12+', label: 'Tecnologías', sublabel: 'Dominadas' },
                        { number: '99%', label: 'Satisfacción', sublabel: 'del Cliente' },
                        { number: '24/7', label: 'Soporte', sublabel: 'Técnico' }
                    ].map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`text-center p-4 sm:p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 group border border-gray-100 hover:border-[#24bd89]/30 hover:scale-105 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                            style={{ transitionDelay: isVisible ? `${200 + index * 100}ms` : '0s' }}
                        >
                            <div className={`text-2xl sm:text-3xl font-bold text-[#24bd89] mb-2 group-hover:scale-110 transition-transform duration-300`}>
                                {stat.number}
                            </div>
                            <div className="text-sm sm:text-base text-gray-800 font-semibold">{stat.label}</div>
                            <div className="text-xs sm:text-sm text-gray-500">{stat.sublabel}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NuestroImpacto;
