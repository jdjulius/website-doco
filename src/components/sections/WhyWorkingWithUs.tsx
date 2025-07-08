import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const WhyWorkingWithUs: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeFeature, setActiveFeature] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('why_working_with_us');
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

    const leftFeatures = [
        {
            id: 1,
            icon: "🎨",
            title: "UI/UX-Centric Web Design",
            description: "Diseños centrados en la experiencia del usuario con interfaces modernas y funcionales."
        },
        {
            id: 2,
            icon: "🛒",
            title: "E-Commerce Solutions",
            description: "Soluciones completas de comercio electrónico optimizadas para conversiones."
        },
        {
            id: 3,
            icon: "📱",
            title: "Responsive Design (mobile)",
            description: "Diseños adaptativos que funcionan perfectamente en cualquier dispositivo."
        },
        {
            id: 4,
            icon: "🔍",
            title: "Search Engine Optimization SEO",
            description: "Optimización para motores de búsqueda para maximizar tu visibilidad online."
        }
    ];

    const rightFeatures = [
        {
            id: 5,
            icon: "⚡",
            title: "Expertise in modern Techs",
            description: "Dominio de las tecnologías más avanzadas y frameworks modernos."
        },
        {
            id: 6,
            icon: "🔧",
            title: "Customized solutions",
            description: "Soluciones personalizadas adaptadas a las necesidades específicas de tu negocio."
        },
        {
            id: 7,
            icon: "💬",
            title: "Transparent Communication",
            description: "Comunicación clara y transparente durante todo el proceso de desarrollo."
        },
        {
            id: 8,
            icon: "🛍️",
            title: "Shopping Cart websites",
            description: "Sitios web con carrito de compras optimizados para e-commerce."
        },
        {
            id: 9,
            icon: "⏰",
            title: "Commitment to deadlines",
            description: "Compromiso absoluto con los plazos de entrega establecidos."
        }
    ];

    const technologies = [
        { name: "WordPress", logo: "📝" },
        { name: "Wix Studio", logo: "🎯" },
        { name: "Figma", logo: "🎨" },
        { name: "Adobe XD", logo: "🔷" },
        { name: "WIX", logo: "🌐" }
    ];

    return (
        <section id="why-working-with-us" ref={sectionRef} className="relative py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
            {/* Efectos de fondo modernos */}
            <div className="absolute inset-0">
                {/* Grid pattern moderno */}
                <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #25a86b 1px, transparent 0)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>
                
                {/* Gradientes dinámicos */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#25a86b]/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#25a86b]/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "4s"}}></div>
                
                {/* Líneas geométricas */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="line-gradient-why" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                                <stop offset="50%" style={{stopColor: "#25a86b", stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                            </linearGradient>
                        </defs>
                        <line x1="0%" y1="20%" x2="100%" y2="20%" stroke="url(#line-gradient-why)" strokeWidth="1" className="animate-pulse" />
                        <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="url(#line-gradient-why)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1s"}} />
                    </svg>
                </div>
                
                {/* Partículas flotantes modernas */}
                <div className="absolute inset-0 opacity-30">
                    {[...Array(18)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-2 h-2 bg-[#25a86b] rounded-full animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${3 + Math.random() * 2}s`
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header principal modernizado */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Badge moderno */}
                    <div className="inline-flex items-center px-4 py-2 bg-[#25a86b]/10 border border-[#25a86b]/20 rounded-full mb-8 backdrop-blur-sm">
                        <span className="w-2 h-2 bg-[#25a86b] rounded-full mr-2 animate-pulse"></span>
                        <span className="text-[#25a86b] text-sm font-medium">Nuestra Propuesta de Valor</span>
                    </div>
                    
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] animate-pulse">
                            Why
                        </span>
                        <br />
                        <span className="text-white">working with us?</span>
                    </h2>
                </div>

                {/* Layout principal con características */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
                    {/* Columna izquierda - Características */}
                    <div className="space-y-6">
                        {leftFeatures.map((feature, index) => (
                            <div
                                key={feature.id}
                                className={`
                                    group transition-all duration-700
                                    ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}
                                `}
                                style={{
                                    animationDelay: isVisible ? `${400 + index * 150}ms` : '0s',
                                }}
                                onMouseEnter={() => setActiveFeature(feature.id)}
                                onMouseLeave={() => setActiveFeature(null)}
                            >
                                <div className={`
                                    flex items-start space-x-4 p-6 rounded-2xl transition-all duration-300 cursor-pointer
                                    ${activeFeature === feature.id 
                                        ? 'bg-gradient-to-r from-[#25a86b]/20 to-transparent border-l-4 border-[#25a86b] shadow-lg' 
                                        : 'hover:bg-gray-800/30'
                                    }
                                `}>
                                    <div className="flex-shrink-0">
                                        <div className={`
                                            w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                                            ${activeFeature === feature.id 
                                                ? 'bg-[#25a86b] scale-110' 
                                                : 'bg-gray-800/50 group-hover:bg-[#25a86b]/20'
                                            }
                                        `}>
                                            <span className="text-2xl">{feature.icon}</span>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`
                                            text-lg font-bold mb-2 transition-colors duration-300
                                            ${activeFeature === feature.id ? 'text-[#25a86b]' : 'text-white group-hover:text-[#25a86b]'}
                                        `}>
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Columna central - CTA */}
                    <div className={`
                        flex flex-col items-center justify-center text-center transition-all duration-1000
                        ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
                    `} style={{transitionDelay: '800ms'}}>
                        <div className="relative bg-gradient-to-br from-gray-800/60 to-gray-900/40 backdrop-blur-xl rounded-3xl p-10 border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500 group overflow-hidden">
                            {/* Efecto de brillo animado */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#25a86b]/5 to-transparent -skew-x-12 group-hover:animate-pulse"></div>
                            
                            <div className="relative">
                                <h3 className="text-3xl font-bold text-white mb-6">
                                    ¿Listo para{' '}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#2dd4bf]">
                                        transformar
                                    </span>
                                    {' '}tu negocio?
                                </h3>
                                <p className="text-gray-300 mb-8 leading-relaxed">
                                    Descubre por qué más de 100 empresas confían en nosotros para sus proyectos digitales.
                                </p>
                                <button className="bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] hover:from-[#1a8a54] hover:to-[#25a86b] text-white font-semibold px-8 py-3 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 hover:shadow-[#25a86b]/25 group-hover:animate-pulse">
                                    Get a quote
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Columna derecha - Características */}
                    <div className="space-y-6">
                        {rightFeatures.map((feature, index) => (
                            <div
                                key={feature.id}
                                className={`
                                    group transition-all duration-700
                                    ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}
                                `}
                                style={{
                                    animationDelay: isVisible ? `${400 + index * 150}ms` : '0s',
                                }}
                                onMouseEnter={() => setActiveFeature(feature.id)}
                                onMouseLeave={() => setActiveFeature(null)}
                            >
                                <div className={`
                                    flex items-start space-x-4 p-6 rounded-2xl transition-all duration-300 cursor-pointer
                                    ${activeFeature === feature.id 
                                        ? 'bg-gradient-to-l from-[#25a86b]/20 to-transparent border-r-4 border-[#25a86b] shadow-lg' 
                                        : 'hover:bg-gray-800/30'
                                    }
                                `}>
                                    <div className="flex-shrink-0">
                                        <div className={`
                                            w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                                            ${activeFeature === feature.id 
                                                ? 'bg-[#25a86b] scale-110' 
                                                : 'bg-gray-800/50 group-hover:bg-[#25a86b]/20'
                                            }
                                        `}>
                                            <span className="text-2xl">{feature.icon}</span>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`
                                            text-lg font-bold mb-2 transition-colors duration-300
                                            ${activeFeature === feature.id ? 'text-[#25a86b]' : 'text-white group-hover:text-[#25a86b]'}
                                        `}>
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sección de tecnologías */}
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    <div className="border-t border-gray-700/50 pt-16">
                        <h3 className="text-2xl font-bold text-center text-white mb-12">
                            Tecnologías que dominamos
                        </h3>
                        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                            {technologies.map((tech, index) => (
                                <div
                                    key={tech.name}
                                    className="group flex flex-col items-center space-y-3 transition-all duration-300 hover:scale-110"
                                >
                                    <div className="w-16 h-16 bg-gradient-to-br from-gray-800/60 to-gray-900/40 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-gray-700/50 group-hover:border-[#25a86b]/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#25a86b]/20">
                                        <span className="text-3xl filter drop-shadow-lg">{tech.logo}</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-400 group-hover:text-[#25a86b] transition-colors duration-300">
                                        {tech.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyWorkingWithUs;
