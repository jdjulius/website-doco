import type React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const HeroSection: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.1, // Para el hero, activamos con menos threshold ya que es la primera sección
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

    const handleVerPlanes = () => {
        // Si ya estamos en la página de planes, solo hacer scroll
        if (location.pathname === '/planes') {
            const planesSection = document.getElementById('planes');
            if (planesSection) {
                planesSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Si estamos en otra página, navegar a planes y luego hacer scroll
            navigate('/planes');
            setTimeout(() => {
                const planesSection = document.getElementById('planes');
                if (planesSection) {
                    planesSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    };

    return (<section id="inicio" ref={sectionRef} className="pt-16 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 lg:py-48 relative z-10">
            <div className={`text-center transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`}>
                <h1 className={`text-5xl md:text-7xl font-bold text-[#2f3240] mb-6 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.2s' : '0s' }}>
                    Páginas Web
                    <span className="block text-[#25a86b]">
                        Profesionales
                    </span>
                </h1>
                <p className={`text-xl text-[#2f3240] mb-8 max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.4s' : '0s' }}>
                    Creamos páginas web modernas, elegantes y funcionales que impulsan tu negocio.
                    Transformamos tus ideas en soluciones confiables.
                </p>
                <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: isVisible ? '0.6s' : '0s' }}>
                    <button 
                        onClick={handleVerPlanes}
                        className="bg-[#25a86b] text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover-scale transition-all text-center cursor-pointer"
                    >
                        Ver Planes
                    </button>
                    <a href="/portafolio" className="border-2 border-[#25a86b] text-[#25a86b] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#25a86b] hover:text-white hover-scale transition-all text-center">
                        Ver Portafolio
                    </a>
                </div>
            </div>
        </div>
    </section>
    );
};

export default HeroSection;
