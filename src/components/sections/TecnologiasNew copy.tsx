import type React from 'react';
import { useState } from 'react';

const Tecnologias: React.FC = () => {
    const [hoveredTech, setHoveredTech] = useState<number | null>(null); const technologies = [
        {
            name: "React",
            icon: "fi fi-ss-globe",
            description: "Interfaces modernas y dinámicas"
        },
        {
            name: "WordPress",
            icon: "fi fi-ss-document",
            description: "CMS flexible y potente"
        },
        {
            name: "Figma",
            icon: "fi fi-ss-palette",
            description: "Diseño colaborativo profesional"
        },
        {
            name: "Next.js",
            icon: "fi fi-ss-rocket",
            description: "Aplicaciones web de alto rendimiento"
        },
        {
            name: "Tailwind",
            icon: "fi fi-ss-brush",
            description: "Estilos modernos y responsive"
        },
        {
            name: "Shopify",
            icon: "fi fi-ss-shopping-cart",
            description: "E-commerce escalable"
        },
        {
            name: "JavaScript",
            icon: "fi fi-ss-settings",
            description: "Funcionalidad interactiva"
        }, {
            name: "PHP",
            icon: "fi fi-ss-terminal",
            description: "Backend robusto y confiable"
        },
        {
            name: "MySQL",
            icon: "fi fi-ss-database",
            description: "Gestión eficiente de datos"
        },
        {
            name: "Node.js",
            icon: "fi fi-ss-globe",
            description: "Desarrollo full-stack"
        },
        {
            name: "Laravel",
            icon: "fi fi-ss-layers",
            description: "Framework PHP elegante"
        },
        {
            name: "Git",
            icon: "fi fi-ss-source-data",
            description: "Control de versiones profesional"
        }
    ];    return (
        <section id="tecnologias" className="relative py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
            {/* Efectos de fondo animados */}
            <div className="absolute inset-0">
                {/* Partículas flotantes */}
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#24bd89] rounded-full animate-pulse opacity-60"></div>
                <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-[#24bd89] rounded-full animate-bounce opacity-40"></div>
                <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-white rounded-full animate-ping opacity-30"></div>
                <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-[#24bd89] rounded-full animate-pulse opacity-50"></div>
                
                {/* Líneas de conexión animadas */}
                <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1000 800">
                    <defs>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#24bd89" stopOpacity="0.3"/>
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1"/>
                        </linearGradient>
                    </defs>
                    <path d="M0,400 Q250,200 500,400 T1000,400" stroke="url(#lineGradient)" strokeWidth="2" fill="none">
                        <animate attributeName="d" 
                            values="M0,400 Q250,200 500,400 T1000,400;M0,400 Q250,600 500,400 T1000,400;M0,400 Q250,200 500,400 T1000,400"
                            dur="8s" repeatCount="indefinite"/>
                    </path>
                </svg>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Título con efecto holográfico */}
                <div className="text-center mb-16">
                    <div className="relative inline-block">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-[#24bd89] to-white bg-clip-text text-transparent animate-pulse">
                            Stack Tecnológico
                        </h2>
                        <div className="absolute -top-2 -left-4 w-full h-full border-2 border-[#24bd89] opacity-20 rounded-lg transform rotate-1"></div>
                        <div className="absolute -bottom-2 -right-4 w-full h-full border-2 border-white opacity-10 rounded-lg transform -rotate-1"></div>
                    </div>
                    <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Tecnologías de vanguardia que impulsan el
                        <span className="text-[#24bd89] font-semibold"> futuro digital</span>
                    </p>
                </div>

                {/* Grid hexagonal innovador */}
                <div className="relative">
                    {/* Centro principal - Tecnología destacada */}
                    <div className="flex justify-center mb-12">
                        <div className="relative group">
                            <div className="w-32 h-32 bg-gradient-to-br from-[#24bd89] to-[#1fa876] transform rotate-45 rounded-3xl shadow-2xl group-hover:scale-110 transition-all duration-500">
                                <div className="absolute inset-4 bg-gray-900 rounded-2xl transform -rotate-45 flex items-center justify-center">
                                    <i className="fi fi-ss-rocket text-4xl text-[#24bd89]"></i>
                                </div>
                            </div>
                            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                                <h3 className="text-lg font-bold text-white">Innovation</h3>
                                <p className="text-sm text-gray-400">Core</p>
                            </div>
                            {/* Efecto de energía */}
                            <div className="absolute inset-0 rounded-3xl bg-[#24bd89] opacity-0 group-hover:opacity-20 animate-ping"></div>
                        </div>
                    </div>

                    {/* Anillos de tecnologías */}
                    <div className="relative flex justify-center">
                        {/* Primer anillo */}
                        <div className="relative w-96 h-96">
                            {technologies.slice(0, 6).map((tech, index) => {
                                const angle = (index * 60) * (Math.PI / 180);
                                const radius = 140;
                                const x = Math.cos(angle) * radius;
                                const y = Math.sin(angle) * radius;
                                
                                return (
                                    <div
                                        key={tech.name}
                                        className="absolute w-20 h-20 group cursor-pointer"
                                        style={{
                                            left: `calc(50% + ${x}px - 40px)`,
                                            top: `calc(50% + ${y}px - 40px)`,
                                            animationDelay: `${index * 0.2}s`
                                        }}
                                        onMouseEnter={() => setHoveredTech(index)}
                                        onMouseLeave={() => setHoveredTech(null)}
                                    >
                                        {/* Hexágono contenedor */}
                                        <div className={`
                                            w-20 h-20 relative transition-all duration-500 group-hover:scale-125
                                            ${hoveredTech === index ? 'animate-bounce' : ''}
                                        `}>
                                            {/* Fondo hexagonal */}
                                            <div className="absolute inset-0 bg-gray-800 transform rotate-45 rounded-lg border-2 border-gray-600 group-hover:border-[#24bd89] transition-all duration-300">
                                                <div className="absolute inset-1 bg-gradient-to-br from-gray-700 to-gray-900 rounded-md transform group-hover:from-[#24bd89] group-hover:to-[#1fa876] transition-all duration-300"></div>
                                            </div>
                                            {/* Icono */}
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <i className={`${tech.icon} text-2xl text-gray-300 group-hover:text-white transition-colors duration-300`}></i>
                                            </div>
                                            {/* Tooltip */}
                                            <div className={`
                                                absolute -bottom-12 left-1/2 transform -translate-x-1/2 
                                                bg-gray-900 text-white px-3 py-1 rounded-lg text-sm font-medium
                                                border border-[#24bd89] transition-all duration-300
                                                ${hoveredTech === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
                                            `}>
                                                {tech.name}
                                                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 border-l border-t border-[#24bd89] rotate-45"></div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Segundo anillo - tecnologías adicionales */}
                    <div className="relative flex justify-center -mt-96">
                        <div className="relative w-[600px] h-[600px]">
                            {technologies.slice(6).map((tech, index) => {
                                const angle = (index * 60) * (Math.PI / 180);
                                const radius = 200;
                                const x = Math.cos(angle) * radius;
                                const y = Math.sin(angle) * radius;
                                const originalIndex = index + 6;
                                
                                return (
                                    <div
                                        key={tech.name}
                                        className="absolute w-16 h-16 group cursor-pointer"
                                        style={{
                                            left: `calc(50% + ${x}px - 32px)`,
                                            top: `calc(50% + ${y}px - 32px)`,
                                            animationDelay: `${originalIndex * 0.15}s`
                                        }}
                                        onMouseEnter={() => setHoveredTech(originalIndex)}
                                        onMouseLeave={() => setHoveredTech(null)}
                                    >
                                        {/* Círculo contenedor */}
                                        <div className={`
                                            w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 
                                            border-2 border-gray-600 group-hover:border-[#24bd89]
                                            flex items-center justify-center transition-all duration-500
                                            group-hover:scale-110 group-hover:from-[#24bd89] group-hover:to-[#1fa876]
                                            ${hoveredTech === originalIndex ? 'animate-pulse shadow-lg shadow-[#24bd89]/50' : ''}
                                        `}>
                                            <i className={`${tech.icon} text-xl text-gray-300 group-hover:text-white transition-colors duration-300`}></i>
                                        </div>
                                        {/* Tooltip */}
                                        <div className={`
                                            absolute -bottom-10 left-1/2 transform -translate-x-1/2 
                                            bg-gray-900 text-white px-2 py-1 rounded text-xs font-medium
                                            border border-[#24bd89] transition-all duration-300 whitespace-nowrap
                                            ${hoveredTech === originalIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
                                        `}>
                                            {tech.name}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Estadísticas dinámicas */}
                <div className="grid grid-cols-3 gap-8 mt-20 text-center">
                    <div className="p-6 bg-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-700 hover:border-[#24bd89] transition-all duration-300 group">
                        <div className="text-4xl font-bold text-[#24bd89] mb-2 group-hover:scale-110 transition-transform">12+</div>
                        <div className="text-gray-300">Tecnologías</div>
                        <div className="text-sm text-gray-500">Dominadas</div>
                    </div>
                    <div className="p-6 bg-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-700 hover:border-[#24bd89] transition-all duration-300 group">
                        <div className="text-4xl font-bold text-[#24bd89] mb-2 group-hover:scale-110 transition-transform">100%</div>
                        <div className="text-gray-300">Proyectos</div>
                        <div className="text-sm text-gray-500">Exitosos</div>
                    </div>
                    <div className="p-6 bg-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-700 hover:border-[#24bd89] transition-all duration-300 group">
                        <div className="text-4xl font-bold text-[#24bd89] mb-2 group-hover:scale-110 transition-transform">24/7</div>
                        <div className="text-gray-300">Soporte</div>
                        <div className="text-sm text-gray-500">Técnico</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Tecnologias;
