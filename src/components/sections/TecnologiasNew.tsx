import type React from 'react';
import { useState } from 'react';

const Tecnologias: React.FC = () => {
    const [hoveredTech, setHoveredTech] = useState<number | null>(null); const technologies = [
        // Frontend Technologies (Primer anillo)
        {
            name: "React",
            icon: "fi fi-ss-rocket",
            description: "Interfaces modernas y dinámicas"
        },
        {
            name: "Next.js",
            icon: "fi fi-ss-globe",
            description: "Aplicaciones web de alto rendimiento"
        },
        {
            name: "JavaScript",
            icon: "fi fi-ss-settings",
            description: "Funcionalidad interactiva"
        },
        {
            name: "Tailwind",
            icon: "fi fi-ss-brush",
            description: "Estilos modernos y responsive"
        },
        {
            name: "Figma",
            icon: "fi fi-ss-palette",
            description: "Diseño colaborativo profesional"
        },
        {
            name: "WordPress",
            icon: "fi fi-ss-document",
            description: "CMS flexible y potente"
        },
        // Backend & Infrastructure (Segundo anillo)
        {
            name: "PHP",
            icon: "fi fi-ss-terminal",
            description: "Backend robusto y confiable"
        },
        {
            name: "Laravel",
            icon: "fi fi-ss-layers",
            description: "Framework PHP elegante"
        },
        {
            name: "Node.js",
            icon: "fi fi-ss-database",
            description: "Desarrollo full-stack"
        },
        {
            name: "MySQL",
            icon: "fi fi-ss-archive",
            description: "Gestión eficiente de datos"
        },
        {
            name: "Git",
            icon: "fi fi-ss-source-data",
            description: "Control de versiones profesional"
        },
        {
            name: "Shopify",
            icon: "fi fi-ss-shopping-cart",
            description: "E-commerce escalable"
        }
    ]; return (
        <section id="tecnologias" className="relative py-20 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
            {/* Efectos de fondo modernos */}
            <div className="absolute inset-0">
                {/* Grid de puntos animado */}
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-1 h-1 bg-[#24bd89] rounded-full animate-ping"></div>
                    <div className="absolute top-32 right-20 w-1 h-1 bg-[#24bd89] rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute bottom-32 left-20 w-1 h-1 bg-[#24bd89] rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute bottom-10 right-10 w-1 h-1 bg-[#24bd89] rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                </div>

                {/* Ondas de fondo */}
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#24bd89]/5 to-transparent transform -skew-y-1"></div>
                <div className="absolute bottom-0 right-0 w-full h-32 bg-gradient-to-t from-[#24bd89]/5 to-transparent transform skew-y-1"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Título moderno */}
                <div className="text-center mb-16">
                    <div className="inline-block relative">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="text-gray-900">Tecnologías</span>
                            <span className="block text-[#24bd89] relative">
                                Innovadoras
                                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#24bd89] to-transparent rounded-full"></div>
                            </span>
                        </h2>
                    </div>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Utilizamos las herramientas más avanzadas para crear
                        <span className="text-[#24bd89] font-semibold"> experiencias digitales extraordinarias</span>
                    </p>
                </div>

                {/* Layout de cards flotantes */}
                <div className="relative">
                    {/* Cards principales en layout masonry */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                        {technologies.map((tech, index) => (
                            <div
                                key={tech.name}
                                className={`
                                    group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl 
                                    transition-all duration-500 cursor-pointer border border-gray-100
                                    ${index % 3 === 0 ? 'transform hover:-translate-y-2' : ''}
                                    ${index % 3 === 1 ? 'transform hover:translate-y-1 hover:-translate-x-1' : ''}
                                    ${index % 3 === 2 ? 'transform hover:-translate-y-1 hover:translate-x-1' : ''}
                                    hover:border-[#24bd89]/30
                                `}
                                style={{
                                    animationDelay: `${index * 0.1}s`,
                                    minHeight: index % 4 === 0 ? '200px' : index % 4 === 1 ? '180px' : '160px'
                                }}
                                onMouseEnter={() => setHoveredTech(index)}
                                onMouseLeave={() => setHoveredTech(null)}
                            >
                                {/* Gradiente de fondo animado */}
                                <div className={`
                                    absolute inset-0 rounded-3xl transition-all duration-500
                                    ${hoveredTech === index
                                        ? 'bg-gradient-to-br from-[#24bd89]/10 via-[#24bd89]/5 to-transparent'
                                        : 'bg-transparent'
                                    }
                                `}></div>

                                {/* Contenido de la card */}
                                <div className="relative z-10">
                                    {/* Icono con efecto flotante */}
                                    <div className="mb-4 relative">
                                        <div className={`
                                            w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100
                                            flex items-center justify-center transition-all duration-500
                                            ${hoveredTech === index
                                                ? 'transform scale-110 bg-gradient-to-br from-[#24bd89] to-[#1fa876] shadow-lg shadow-[#24bd89]/25'
                                                : 'group-hover:scale-105'
                                            }
                                        `}>
                                            <i className={`
                                                ${tech.icon} text-2xl transition-colors duration-300
                                                ${hoveredTech === index ? 'text-white' : 'text-gray-600 group-hover:text-[#24bd89]'}
                                            `}></i>
                                        </div>
                                        {/* Efecto de resplandor */}
                                        <div className={`
                                            absolute inset-0 rounded-2xl transition-opacity duration-300
                                            ${hoveredTech === index ? 'opacity-100' : 'opacity-0'}
                                            bg-[#24bd89]/20 blur-xl
                                        `}></div>
                                    </div>

                                    {/* Nombre de la tecnología */}
                                    <h3 className={`
                                        text-lg font-bold mb-2 text-center transition-colors duration-300
                                        ${hoveredTech === index ? 'text-[#24bd89]' : 'text-gray-800'}
                                    `}>
                                        {tech.name}
                                    </h3>

                                    {/* Descripción */}
                                    <p className={`
                                        text-sm text-center leading-relaxed transition-all duration-300
                                        ${hoveredTech === index ? 'text-gray-700' : 'text-gray-500'}
                                    `}>
                                        {tech.description}
                                    </p>

                                    {/* Indicador de progreso animado */}
                                    <div className="mt-4">
                                        <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                                            <div className={`
                                                h-full bg-gradient-to-r from-[#24bd89] to-[#1fa876] rounded-full
                                                transition-all duration-1000 ease-out
                                                ${hoveredTech === index ? 'w-full' : 'w-0'}
                                            `}></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Efectos de borde animados */}
                                <div className={`
                                    absolute inset-0 rounded-3xl transition-opacity duration-300
                                    bg-gradient-to-r from-[#24bd89]/20 via-transparent to-[#24bd89]/20
                                    ${hoveredTech === index ? 'opacity-100' : 'opacity-0'}
                                `} style={{
                                        background: hoveredTech === index
                                            ? 'conic-gradient(from 0deg, #24bd89, transparent, #24bd89)'
                                            : 'transparent',
                                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                        WebkitMaskComposite: 'xor',
                                        padding: '2px'
                                    }}></div>
                            </div>
                        ))}
                    </div>

                    {/* Sección de estadísticas modernas */}
                    <div className="relative mt-16">
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Nuestro Impacto</h3>
                            <div className="w-20 h-1 bg-[#24bd89] mx-auto rounded-full"></div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { number: '50+', label: 'Proyectos', sublabel: 'Completados' },
                                { number: '12+', label: 'Tecnologías', sublabel: 'Dominadas' },
                                { number: '99%', label: 'Satisfacción', sublabel: 'del Cliente' },
                                { number: '24/7', label: 'Soporte', sublabel: 'Técnico' }
                            ].map((stat, index) => (
                                <div
                                    key={stat.label}
                                    className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-[#24bd89]/30"
                                    style={{ animationDelay: `${index * 0.2}s` }}
                                >
                                    <div className="text-3xl font-bold text-[#24bd89] mb-2 group-hover:scale-110 transition-transform">
                                        {stat.number}
                                    </div>
                                    <div className="text-gray-800 font-semibold">{stat.label}</div>
                                    <div className="text-sm text-gray-500">{stat.sublabel}</div>

                                    {/* Línea de progreso */}
                                    <div className="mt-3 w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-[#24bd89] to-[#1fa876] rounded-full transition-all duration-1000 ease-out group-hover:w-full w-3/4"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Tecnologias;
