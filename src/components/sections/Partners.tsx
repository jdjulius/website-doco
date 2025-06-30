import type React from 'react';
import { useState, useEffect, useRef } from 'react';

const Partners: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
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

    const partners = [
        { name: "Desarrollo Web", icon: "fi fi-ss-globe" },
        { name: "Diseño UI/UX", icon: "fi fi-ss-palette" },
        { name: "E-commerce", icon: "fi fi-ss-shopping-cart" },
        { name: "SEO", icon: "fi fi-ss-search" },
        { name: "Hosting", icon: "fi fi-ss-globe" },
        { name: "Móviles", icon: "fi fi-ss-mobile" },
        { name: "Analytics", icon: "fi fi-ss-chart-tree" },
        { name: "Seguridad", icon: "fi fi-ss-shield" },
        { name: "Soporte", icon: "fi fi-ss-headset" },
        { name: "Bases de Datos", icon: "fi fi-ss-database" },
        { name: "APIs", icon: "fi fi-ss-settings" },
        { name: "Cloud", icon: "fi fi-ss-cloud" }
    ];

    // Duplicamos los partners para crear el efecto infinito
    const duplicatedPartners = [...partners, ...partners]; return (
        <section id="partners" ref={sectionRef} className="py-16 pb-32 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                    <h2 className={`text-5xl md:text-6xl font-bold mb-4 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.2s' : '0s' }}>
                        <span className="text-white">Aliados</span>
                        <span className="block text-[#24bd89]">Asociados</span>
                    </h2>
                    <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                        Trabajamos con las mejores tecnologías y plataformas del mercado
                    </p>
                </div>

                {/* Carrusel de partners */}
                <div className={`overflow-hidden transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.6s' : '0s' }}>
                    <div className="flex animate-marquee-mobile md:animate-marquee space-x-8 md:space-x-16">
                        {duplicatedPartners.map((partner, index) => (
                            <div
                                key={`${partner.name}-${index}`}
                                className={`flex flex-col items-center justify-center min-w-[100px] md:min-w-[120px] group transition-all duration-500 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}
                                style={{ animationDelay: isVisible ? `${0.8 + (index % 12) * 0.05}s` : '0s' }}
                            >
                                <div className={`w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mb-2 transition-all duration-300 ${isVisible ? 'animate-pulse-icon' : ''}`}>
                                    <i className={`${partner.icon} text-3xl md:text-4xl text-gray-300 group-hover:text-[#24bd89] transition-all duration-300 hover:scale-110 ${isVisible ? 'animate-glow' : ''}`} style={{ animationDelay: isVisible ? `${1.0 + (index % 12) * 0.05}s` : '0s' }}></i>
                                </div>
                                <span className={`text-xs md:text-sm font-medium text-gray-400 group-hover:text-white transition-all duration-300 ${isVisible ? 'animate-shimmer' : ''}`} style={{ animationDelay: isVisible ? `${1.2 + (index % 12) * 0.05}s` : '0s' }}>
                                    {partner.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Partners;
