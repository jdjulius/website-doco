import React, { useEffect } from 'react';
import Tecnologias from '../components/sections/Tecnologias';
import Partners from '../components/sections/Partners';
import NuestroImpacto from '../components/sections/NuestroImpacto';

// Import analytics
import { initGA, trackPageView } from '../utils/analytics';

const TecnologiaPage: React.FC = () => {
    // Initialize Google Analytics and scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);
        initGA();
        trackPageView('/tecnologia', 'DogmaCode - Tecnología');
    }, []);

    return (
        <div className="min-h-screen bg-[#f2f2f2]">
            {/* Hero Banner para Tecnología */}
            <section className="relative py-32 bg-[#0b170b] overflow-hidden">
                {/* Efectos de fondo */}
                <div className="absolute inset-0">
                    {/* Partículas de código */}
                    <div className="absolute inset-0 opacity-20">
                        {[...Array(30)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute text-[#25a86b] text-xs font-mono animate-pulse"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 3}s`,
                                    animationDuration: `${2 + Math.random() * 2}s`
                                }}
                            >
                                {['</>', '{}', '[]', '<>', '//', '==', '=>', '&&'][Math.floor(Math.random() * 8)]}
                            </div>
                        ))}
                    </div>
                    
                    {/* Círculos decorativos */}
                    <div className="absolute top-20 left-10 w-96 h-96 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#25a86b]/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                    
                    {/* Grid pattern */}
                    <div className="absolute inset-0 opacity-5">
                        <div className="w-full h-full" style={{
                            backgroundImage: 'linear-gradient(#25a86b 1px, transparent 1px), linear-gradient(90deg, #25a86b 1px, transparent 1px)',
                            backgroundSize: '50px 50px'
                        }}></div>
                    </div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        {/* Badge superior */}
                        <div className="inline-flex items-center space-x-2 bg-[#25a86b]/10 rounded-full px-6 py-3 mb-8 border border-[#25a86b]/20">
                            <div className="w-2 h-2 bg-[#25a86b] rounded-full animate-ping"></div>
                            <span className="text-[#25a86b] font-semibold text-sm tracking-wider uppercase">
                                Innovación Tecnológica
                            </span>
                        </div>

                        {/* Título principal */}
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8">
                            <span className="text-white">Nuestra</span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                                Tecnología
                            </span>
                        </h1>

                        {/* Descripción */}
                        <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
                            Construimos el futuro digital con las tecnologías más avanzadas, 
                            <span className="text-[#25a86b] font-semibold"> creando soluciones innovadoras</span> que 
                            transforman industrias y generan impacto real.
                        </p>

                        {/* Stats rápidas */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                            {[
                                { number: '50+', label: 'Tecnologías' },
                                { number: '15+', label: 'Frameworks' },
                                { number: '100+', label: 'Proyectos Tech' },
                                { number: '99.9%', label: 'Uptime' }
                            ].map((stat, index) => (
                                <div key={stat.label} className="group">
                                    <div className="bg-[#1a1a1a]/30 backdrop-blur-lg rounded-2xl p-6 border border-[#25a86b]/20 hover:border-[#25a86b]/40 transition-all duration-300 hover:scale-105">
                                        <div className="text-3xl md:text-4xl font-bold text-[#25a86b] mb-2 group-hover:scale-110 transition-transform duration-300">
                                            {stat.number}
                                        </div>
                                        <div className="text-sm md:text-base text-gray-300 font-medium">
                                            {stat.label}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="mt-16">
                            <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-[#25a86b]/20 to-[#25a86b]/20 rounded-full px-8 py-4 border border-[#25a86b]/30">
                                <span className="text-[#25a86b] font-medium text-lg">⚡ Potencia tu proyecto con tecnología de vanguardia</span>
                            </div>
                        </div>
                    </div>
                </div>

              
            </section>

            {/* Secciones principales */}
            <Tecnologias />
            <Partners />
            <NuestroImpacto />
        </div>
    );
};

export default TecnologiaPage;
