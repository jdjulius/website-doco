import type React from 'react';
import { useState, useEffect, useRef } from 'react';

const Tecnologias: React.FC = () => {
    const [hoveredTech, setHoveredTech] = useState<number | null>(null);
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
    }, []);    const technologies = [
        {
            name: "React",
            icon: "⚛️",
            description: "Biblioteca para construir interfaces de usuario dinámicas y escalables",
            color: "from-blue-500 to-cyan-500",
            category: "Frontend"
        },
        {
            name: "TypeScript",
            icon: "🔷",
            description: "JavaScript con tipado estático para un desarrollo más seguro",
            color: "from-blue-600 to-blue-800",
            category: "Lenguaje"
        },
        {
            name: "Node.js",
            icon: "🟢",
            description: "Entorno de ejecución para JavaScript del lado del servidor",
            color: "from-green-500 to-green-700",
            category: "Backend"
        },
        {
            name: "Next.js",
            icon: "▲",
            description: "Framework de React para aplicaciones web modernas y performantes",
            color: "from-gray-700 to-black",
            category: "Framework"
        },
        {
            name: "Python",
            icon: "🐍",
            description: "Lenguaje versátil para desarrollo web, IA y automatización",
            color: "from-yellow-500 to-blue-600",
            category: "Lenguaje"
        },
        {
            name: "MongoDB",
            icon: "🍃",
            description: "Base de datos NoSQL flexible y escalable",
            color: "from-green-600 to-green-800",
            category: "Base de Datos"
        },
        {
            name: "AWS",
            icon: "☁️",
            description: "Servicios en la nube para infraestructura escalable",
            color: "from-orange-500 to-orange-700",
            category: "Cloud"
        },
        {
            name: "Docker",
            icon: "🐳",
            description: "Containerización para desarrollo y despliegue consistente",
            color: "from-blue-400 to-blue-600",
            category: "DevOps"
        },
        {
            name: "GraphQL",
            icon: "🔗",
            description: "API query language para solicitudes de datos eficientes",
            color: "from-pink-500 to-purple-600",
            category: "API"
        },
        {
            name: "TailwindCSS",
            icon: "🎨",
            description: "Framework CSS para diseño rápido y consistente",
            color: "from-cyan-400 to-blue-500",
            category: "Styling"
        },
        {
            name: "PostgreSQL",
            icon: "🐘",
            description: "Base de datos relacional robusta y confiable",
            color: "from-blue-700 to-indigo-800",
            category: "Base de Datos"
        },
        {
            name: "AI/ML",
            icon: "🤖",
            description: "Inteligencia Artificial y Machine Learning integrados",
            color: "from-purple-500 to-pink-600",
            category: "AI"
        }
    ];    return (
        <section id="tecnologias" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#0b170b] via-[#1a1a1a] to-[#0b170b] overflow-hidden">
            {/* Bordes laterales decorativos */}
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-[#4ade80]/50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[#4ade80]/50 to-transparent"></div>
            
            {/* Bordes laterales más anchos con gradiente */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#4ade80]/5 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#4ade80]/5 to-transparent pointer-events-none"></div>
            
            {/* Efectos de fondo futuristas */}
            <div className="absolute inset-0">
                {/* Partículas flotantes */}
                <div className="absolute inset-0 opacity-30">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-[#25a86b] rounded-full animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${2 + Math.random() * 2}s`
                            }}
                        ></div>
                    ))}
                </div>
                
                {/* Líneas de conexión animadas */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                                <stop offset="50%" style={{stopColor: "#25a86b", stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                            </linearGradient>
                        </defs>
                        <line x1="0" y1="20%" x2="100%" y2="80%" stroke="url(#line-gradient)" strokeWidth="1" className="animate-pulse" />
                        <line x1="100%" y1="30%" x2="0" y2="70%" stroke="url(#line-gradient)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1s"}} />
                    </svg>
                </div>
                
                {/* Gradientes de fondo */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#25a86b]/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                {/* Contenedor interno con bordes adicionales */}
                <div className="relative">
                    {/* Bordes internos sutiles */}
                    <div className="absolute inset-y-0 -left-4 w-px bg-gradient-to-b from-transparent via-[#4ade80]/20 to-transparent"></div>
                    <div className="absolute inset-y-0 -right-4 w-px bg-gradient-to-b from-transparent via-[#4ade80]/20 to-transparent"></div>
                
                    {/* Header mejorado */}
                    <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="inline-block relative mb-8">
                        <h2 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="text-white">Tecnologías</span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                                Innovadoras
                            </span>
                        </h2>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-[#25a86b] rounded-full"></div>
                    </div>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
                        Construimos el futuro digital con las tecnologías más avanzadas del mercado, 
                        <span className="text-[#25a86b] font-semibold"> creando soluciones que transforman industrias</span>
                    </p>
                    
                    {/* Stats rápidas */}
                    <div className="flex justify-center space-x-8 mt-12">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#25a86b]">12+</div>
                            <div className="text-sm text-gray-400">Tecnologías</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#25a86b]">100+</div>
                            <div className="text-sm text-gray-400">Proyectos</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#25a86b]">99.9%</div>
                            <div className="text-sm text-gray-400">Uptime</div>
                        </div>
                    </div>
                </div>

                {/* Grid de tecnologías moderno */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {technologies.map((tech, index) => (
                        <div
                            key={tech.name}
                            className={`
                                group relative bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] rounded-2xl p-6 
                                border border-[#25a86b]/20 hover:border-[#25a86b]/50 
                                transition-all duration-500 cursor-pointer
                                hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#25a86b]/20
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                            `}
                            style={{
                                animationDelay: isVisible ? `${0.6 + index * 0.1}s` : '0s',
                            }}
                            onMouseEnter={() => setHoveredTech(index)}
                            onMouseLeave={() => setHoveredTech(null)}
                        >
                            {/* Gradiente de fondo dinámico */}
                            <div className={`
                                absolute inset-0 rounded-2xl transition-all duration-500 opacity-0 group-hover:opacity-20
                                bg-gradient-to-br ${tech.color}
                            `}></div>

                            {/* Contenido de la card */}
                            <div className="relative z-10">
                                {/* Categoría */}
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-medium text-[#25a86b] bg-[#25a86b]/10 px-2 py-1 rounded-full">
                                        {tech.category}
                                    </span>
                                    <div className={`
                                        text-3xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-12
                                        ${hoveredTech === index ? 'animate-bounce' : ''}
                                    `}>
                                        {tech.icon}
                                    </div>
                                </div>

                                {/* Nombre de la tecnología */}
                                <h3 className={`
                                    text-lg font-bold mb-3 transition-colors duration-300
                                    ${hoveredTech === index ? 'text-[#25a86b]' : 'text-white'}
                                `}>
                                    {tech.name}
                                </h3>

                                {/* Descripción */}
                                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                    {tech.description}
                                </p>

                                {/* Indicador de progreso/experiencia */}
                                <div className="mt-4 pt-4 border-t border-[#25a86b]/20">
                                    <div className="flex justify-between items-center text-xs text-gray-500">
                                        <span>Experiencia</span>
                                        <span className="text-[#25a86b]">Experto</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                                        <div className="bg-gradient-to-r from-[#25a86b] to-[#1a8a54] h-1 rounded-full w-full transition-all duration-1000"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action */}
                <div className={`text-center mt-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1.5s'}}>
                    <div className="inline-block bg-gradient-to-r from-[#25a86b]/10 to-[#25a86b]/10 rounded-2xl p-8 border border-[#25a86b]/20">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            ¿Listo para construir algo increíble?
                        </h3>
                        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                            Aprovecha nuestro expertise en tecnologías de vanguardia para llevar tu proyecto al siguiente nivel.
                        </p>
                        <button className="bg-[#25a86b] hover:bg-[#1a8a54] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                            Iniciar Proyecto
                        </button>
                    </div>
                </div>
                
                </div> {/* Cierre del contenedor interno con bordes */}
            </div> {/* Cierre del contenedor principal */}
        </section>
    );
};

export default Tecnologias;
