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
                               
                                
                                {/* Si tienes la imagen real, reemplaza el div de arriba con: */}
                                <img 
                                    src="/public/dev.png" 
                                    alt="Descripción de la imagen"
                                    className="w-full h-full object-cover"
                                /> */
                            </div>
                        </div>
                    </div>

                    {/* Contenido de texto del lado derecho */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.3s' : '0s' }}>
                        <h2 className="font-bold text-gray-900 mb-8" style={{ fontSize: '60px', lineHeight: '1.1' }}>
                            Compromiso con Resultados
                        </h2>
                        
                        <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                            <p>
                                No creamos sitios web por crear. Cada proyecto que desarrollamos 
                                está diseñado estratégicamente para <strong>convertir visitantes en clientes</strong>. 
                                Implementamos las mejores prácticas de UX/UI, optimización SEO 
                                y técnicas de conversión para maximizar el impacto de su inversión.
                            </p>
                            
                            <p>
                                Nuestro proceso incluye análisis de competencia, investigación de 
                                mercado y estrategias de contenido que posicionan a nuestros clientes 
                                como líderes en sus respectivos sectores. Porque un sitio web exitoso 
                                es aquel que genera crecimiento real y sostenible para su negocio.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MarketingADN2;
