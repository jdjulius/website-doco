import { useState, useEffect, useRef } from 'react';
import React from 'react';
import { trackSectionView, trackPortfolioView } from '../../utils/analytics';
import { useNavigate } from 'react-router-dom';


const Portafolio: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
        const navigate = useNavigate();


    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('portafolio');
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handleProjectClick = (projectTitle: string) => {
        trackPortfolioView(projectTitle);
    };

     const handleClick = (page: string) => {
        navigate(page);
    };

    const projects = [
        {
            title: "Restaurante Gourmet",
            category: "Gastronomía",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
        },
        {
            title: "Clínica Dental",
            category: "Salud",
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
        },
        {
            title: "Tienda de Moda",
            category: "E-commerce",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
        },
        {
            title: "Estudio de Arquitectura",
            category: "Profesional",
            image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
        },
        {
            title: "Gimnasio Fitness",
            category: "Deportes",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
        },
        {
            title: "Agencia de Viajes",
            category: "Turismo",
            image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
        }
    ];

    return (
        <section ref={sectionRef} id="portafolio" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-gray-900">Proyectos</span>
                        <span className="block text-[#25a86b]">Creados</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Algunos de nuestros trabajos más recientes que demuestran nuestra calidad y creatividad
                    </p>
                    <div className="w-24 h-1 bg-[#25a86b] mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={project.title}
                            className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-1000 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                            style={{ transitionDelay: isVisible ? `${200 + index * 150}ms` : '0ms' }}
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-32 sm:h-40 lg:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                {/* Overlay con efecto de glow */}
                                <div className="absolute inset-0 bg-[#25a86b]/0 group-hover:bg-[#25a86b]/10 transition-all duration-300"></div>
                            </div>
                            <div className="p-3 sm:p-4 lg:p-6">
                                <span className="text-xs sm:text-sm text-[#25a86b] font-semibold">{project.category}</span>
                                <h3 className="text-sm sm:text-lg lg:text-xl font-semibold text-[#2f3240] mt-1 group-hover:text-[#25a86b] transition-colors duration-300">{project.title}</h3>
                                <button
                                    className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base text-[#25a86b] hover:text-[#1a8a54] font-medium transition-all duration-300 transform hover:translate-x-1"
                                    onClick={() => handleProjectClick(project.title)}
                                >
                                    Ver Proyecto →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portafolio;
