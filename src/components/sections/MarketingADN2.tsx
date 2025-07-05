import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const MarketingADN2: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('marketing_adn_2');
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
        <section id="marketing-adn-2" ref={sectionRef} className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Imagen del lado izquierdo */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                        <div className="relative">
                            {/* Fondo verde decorativo */}
                            <div className="absolute inset-0 bg-[#25a86b] rounded-lg transform -rotate-3 opacity-90"></div>
                            
                            {/* Contenedor de la imagen */}
                            <div className="relative bg-gray-100 rounded-lg overflow-hidden shadow-2xl">
                                {/* Placeholder para la imagen */}
                                <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                                    <div className="text-center text-gray-600">
                                        <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                        </svg>
                                        <p className="text-sm font-medium">Persona</p>
                                        <p className="text-xs">Título</p>
                                    </div>
                                </div>
                                
                                {/* Si tienes la imagen real, reemplaza el div de arriba con: */}
                                {/* <img 
                                    src="/path/to/image.jpg" 
                                    alt="Descripción de la imagen"
                                    className="w-full h-full object-cover"
                                /> */}
                            </div>
                        </div>
                    </div>

                    {/* Contenido de texto del lado derecho */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.3s' : '0s' }}>
                        <h2 className="font-bold text-gray-900 mb-8" style={{ fontSize: '60px', lineHeight: '1.1' }}>
                            Innovación Digital
                        </h2>
                        
                        <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                            <p>
                                Nuestra experiencia en desarrollo web se combina con las mejores 
                                prácticas de marketing digital para crear soluciones que no solo 
                                se ven increíbles, sino que también generan resultados reales 
                                para nuestros clientes.
                            </p>
                            
                            <p>
                                Con más de 5 años de experiencia en el mercado, hemos ayudado 
                                a cientos de empresas a transformar su presencia digital, 
                                aumentando su visibilidad online y mejorando sus conversiones 
                                de manera significativa.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MarketingADN2;
