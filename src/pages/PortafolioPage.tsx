import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { trackPageView } from '../utils/analytics';
import Portafolio from '../components/sections/Portafolio';

const PortafolioPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    useEffect(() => {
        trackPageView('/portafolio', 'DogmaCode - Portafolio de Proyectos');
        window.scrollTo(0, 0);
    }, []);

    const handleIniciarProyecto = () => {
        // Si ya estamos en la página de contacto, solo hacer scroll
        if (location.pathname === '/contacto') {
            const contactoSection = document.getElementById('contacto');
            if (contactoSection) {
                contactoSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Si estamos en otra página, navegar a contacto y luego hacer scroll
            navigate('/contacto');
            setTimeout(() => {
                const contactoSection = document.getElementById('contacto');
                if (contactoSection) {
                    contactoSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    };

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

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Banner */}
            <section className="relative bg-gradient-to-br from-[#2f3240] via-[#25a86b] to-[#1a8a54] text-white py-20 lg:py-32 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute top-40 right-20 w-20 h-20 bg-white rounded-full animate-bounce"></div>
                    <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white rounded-full animate-ping"></div>
                    <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-white rounded-full animate-pulse"></div>
                </div>

                {/* Geometric Patterns */}
                <div className="absolute inset-0 opacity-5">
                    <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1000 1000">
                        <polygon points="100,100 200,50 300,100 200,150" fill="white" className="animate-pulse" />
                        <polygon points="700,200 800,150 900,200 800,250" fill="white" className="animate-bounce" />
                        <polygon points="150,600 250,550 350,600 250,650" fill="white" className="animate-ping" />
                        <polygon points="650,700 750,650 850,700 750,750" fill="white" className="animate-pulse" />
                    </svg>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                            Nuestro
                            <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                                Portafolio
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-4xl mx-auto text-white/90 font-light">
                            Descubre los proyectos que han transformado negocios y llevado marcas al siguiente nivel
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse"></div>
                                <span>50+ Proyectos Exitosos</span>
                            </div>
                            <div className="hidden sm:block w-px h-6 bg-white/60"></div>
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse"></div>
                                <span>100% Satisfacción del Cliente</span>
                            </div>
                            <div className="hidden sm:block w-px h-6 bg-white/60"></div>
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse"></div>
                                <span>Soluciones Innovadoras</span>
                            </div>
                        </div>
                    </div>

                    {/* Floating Cards Animation */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/4 left-10 w-20 h-20 bg-white/10 rounded-lg transform rotate-12 animate-float"></div>
                        <div className="absolute top-1/3 right-10 w-16 h-16 bg-white/10 rounded-lg transform -rotate-12 animate-float-delayed"></div>
                        <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-white/10 rounded-lg transform rotate-45 animate-float"></div>
                        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-white/10 rounded-lg transform -rotate-6 animate-float-delayed"></div>
                    </div>
                </div>

             
            </section>

            {/* Portfolio Section */}
            <Portafolio />

            {/* Call to Action Section */}
            <section className="bg-gradient-to-r from-[#25a86b] to-[#1a8a54] py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        ¿Listo para tu próximo proyecto?
                    </h2>
                    <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Únete a nuestros clientes satisfechos y transforma tu negocio con una solución web profesional.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleIniciarProyecto}
                            className="bg-white text-[#25a86b] hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors duration-300 cursor-pointer border-none focus:outline-none focus:ring-2 focus:ring-white/50"
                        >
                            <span className="flex items-center justify-center">
                                <i className="fi fi-ss-rocket mr-2"></i>
                                Iniciar Proyecto
                            </span>
                        </button>
                        <button
                            onClick={handleVerPlanes}
                            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#25a86b] font-semibold px-8 py-3 rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50"
                        >
                            <span className="flex items-center justify-center">
                                <i className="fi fi-ss-layers mr-2"></i>
                                Ver Planes
                            </span>
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PortafolioPage;
