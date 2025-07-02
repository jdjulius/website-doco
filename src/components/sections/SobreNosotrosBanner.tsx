import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const SobreNosotrosBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('sobre_nosotros_banner');
                }
            },
            {
                threshold: 0.1,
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

    return (
        <section id="sobre-nosotros-banner" ref={sectionRef} className="relative pt-32 pb-20 bg-gradient-to-br from-[#e9f7f0] via-[#ffffff] to-[#f2f2f2] overflow-hidden">
            {/* Efectos de fondo modernos */}
            <div className="absolute inset-0">
                {/* Puntos animados */}
                <div className="absolute inset-0 opacity-40">
                    <div className="absolute top-20 left-20 w-2 h-2 bg-[#25a86b] rounded-full animate-ping"></div>
                    <div className="absolute top-40 right-32 w-1 h-1 bg-[#25a86b] rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute bottom-40 left-32 w-1.5 h-1.5 bg-[#25a86b] rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute bottom-20 right-20 w-2 h-2 bg-[#25a86b] rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                </div>
                {/* Orbes de fondo */}
                <div className="absolute top-20 left-10 w-96 h-96 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#e9f7f0]/80 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                {/* Formas geométricas */}
                <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-[#25a86b]/20 rotate-45 rounded-lg"></div>
                <div className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-[#25a86b]/10 rotate-12 rounded-full"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    {/* Badge superior */}

                    {/* Título principal */}
                    <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6">
                            <span className="text-[#0b170b]">Sobre</span>
                            <br />
                            <span className="text-[#25a86b] relative">
                                Nosotros
                                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-[#25a86b]/20 rounded-full blur-sm"></div>
                            </span>
                        </h1>
                    </div>

                    {/* Descripción */}
                    <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
                        <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                            Somos un equipo apasionado de desarrolladores y diseñadores que transforma ideas en
                            <span className="text-[#25a86b] font-semibold"> soluciones digitales extraordinarias</span>.
                            Conoce nuestra historia, valores y el compromiso que nos mueve cada día.
                        </p>
                    </div>

                    {/* Stats rápidas */}
                    <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '600ms' }}>
                        {[
                            { number: '50+', label: 'Proyectos Exitosos' },
                            { number: '5+', label: 'Años de Experiencia' },
                            { number: '99%', label: 'Clientes Satisfechos' },
                            { number: '24/7', label: 'Soporte Técnico' }
                        ].map((stat, index) => (
                            <div key={stat.label} className="text-center group">
                                <div className="bg-[#ffffff]/80 backdrop-blur-lg rounded-2xl p-6 border border-[#e9f7f0]/60 hover:border-[#25a86b]/30 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                    <div className="text-3xl md:text-4xl font-bold text-[#25a86b] mb-2 group-hover:scale-110 transition-transform duration-300">
                                        {stat.number}
                                    </div>
                                    <div className="text-sm md:text-base text-[#0b170b] font-medium">
                                        {stat.label}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>


                </div>
            </div>

            {/* Decorative bottom wave */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                <svg className="relative block w-full h-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M1200 0L0 0 892.25 114.72 1200 0z" className="fill-[#ffffff]"></path>
                </svg>
            </div>
        </section>
    );
};

export default SobreNosotrosBanner;
