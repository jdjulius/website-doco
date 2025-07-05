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
                            Nuestra Filosofía Digital
                        </h2>
                        
                        <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                            <p>
                                Creemos que <strong>cada empresa merece una presencia digital de calidad</strong>. 
                                En DogmaCode combinamos diseño atractivo, funcionalidad superior y estrategias 
                                de marketing digital para crear sitios web que no solo se ven bien, sino que 
                                generan resultados reales para nuestros clientes.
                            </p>
                            
                            <p>
                                Nuestro enfoque va más allá del simple desarrollo web. Nos convertimos en 
                                socios estratégicos de nuestros clientes, entendiendo sus objetivos de 
                                negocio y creando soluciones digitales que impulsan su crecimiento y 
                                maximizan su retorno de inversión.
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
                                
                                
                                {/* Si tienes la imagen real, reemplaza el div de arriba con: */}
                                <img 
                                    src="/public/web.png" 
                                    alt="Equipo DogmaCode trabajando"
                                    className="w-full h-full object-cover"
                                /> 
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MarketingADN;
