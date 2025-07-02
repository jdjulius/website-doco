import React, { useEffect } from 'react';
import { trackPageView } from '../utils/analytics';
import Portafolio from '../components/sections/Portafolio';

const PortafolioPage: React.FC = () => {
    useEffect(() => {
        trackPageView('/portafolio', 'DogmaCode - Portafolio de Proyectos');
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Banner */}
            <section className="relative bg-gradient-to-br from-[#2f3240] via-[#24bd89] to-[#1fa876] text-white py-20 lg:py-32 overflow-hidden">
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
                            <span className="block bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">
                                Portafolio
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-4xl mx-auto text-green-100 font-light">
                            Descubre los proyectos que han transformado negocios y llevado marcas al siguiente nivel
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
                                <span>50+ Proyectos Exitosos</span>
                            </div>
                            <div className="hidden sm:block w-px h-6 bg-green-300"></div>
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
                                <span>100% Satisfacción del Cliente</span>
                            </div>
                            <div className="hidden sm:block w-px h-6 bg-green-300"></div>
                            <div className="flex items-center gap-2 text-lg">
                                <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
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

                {/* Wave Separator */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                    <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#f9fafb"></path>
                    </svg>
                </div>
            </section>

            {/* Portfolio Section */}
            <Portafolio />

            {/* Call to Action Section */}
            <section className="bg-gradient-to-r from-[#2f3240] to-[#24bd89] py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        ¿Listo para tu próximo proyecto?
                    </h2>
                    <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
                        Únete a nuestros clientes satisfechos y lleva tu negocio al siguiente nivel con una solución web profesional.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/#contacto"
                            className="bg-white text-[#2f3240] px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                            Iniciar Proyecto
                        </a>
                        <a
                            href="/#planes"
                            className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#2f3240] transform hover:scale-105 transition-all duration-300"
                        >
                            Ver Planes
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PortafolioPage;
