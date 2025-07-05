import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const MarketingADN: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('marketing_adn');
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
        <section id="marketing-adn" ref={sectionRef} className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Contenido de texto */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                        <h2 className="font-bold text-gray-900 mb-8" style={{ fontSize: '60px', lineHeight: '1.1' }}>
                            Marketing en nuestro ADN
                        </h2>
                        
                        <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                            <p>
                                <strong>BIGSEO</strong> fue fundado en el 2012 por Romuald Fons, Best 100 
                                Influencer por Forbes (2021), Top Business Influencer por Eshow 
                                (2022) y reconocido como uno de los marketers más influyentes a 
                                nivel internacional.
                            </p>
                            
                            <p>
                                Hace más de 10 años que Romuald Fons ayuda a empresas y 
                                emprendedores a mejorar sus negocios con marketing digital, 
                                impulsando la mayor comunidad de SEO de habla hispana del 
                                mundo y contando formando a más de 1 millón de personas en sus 
                                redes sociales.
                            </p>
                        </div>
                    </div>

                    {/* Imagen de Romuald Fons */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.3s' : '0s' }}>
                        <div className="relative">
                            {/* Fondo verde decorativo */}
                            <div className="absolute inset-0 bg-[#25a86b] rounded-lg transform rotate-3 opacity-90"></div>
                            
                            {/* Contenedor de la imagen */}
                            <div className="relative bg-gray-100 rounded-lg overflow-hidden shadow-2xl">
                                {/* Placeholder para la imagen - aquí iría la imagen real de Romuald Fons */}
                                <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                                    <div className="text-center text-gray-600">
                                        <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                        </svg>
                                        <p className="text-sm font-medium">Romuald Fons</p>
                                        <p className="text-xs">Fundador de BIGSEO</p>
                                    </div>
                                </div>
                                
                                {/* Si tienes la imagen real, reemplaza el div de arriba con: */}
                                {/* <img 
                                    src="/path/to/romuald-fons-image.jpg" 
                                    alt="Romuald Fons - Fundador de BIGSEO"
                                    className="w-full h-full object-cover"
                                /> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MarketingADN;
