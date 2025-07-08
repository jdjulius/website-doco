import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { trackSectionView } from '../../utils/analytics';

const WhyWorkingWithUs: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeFeature, setActiveFeature] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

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

    const handleObtenerCotizacion = () => {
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

    const leftFeatures = [
        {
            id: 1,
            icon: "fi fi-ss-palette",
            title: "Diseño Web Centrado en UI/UX",
            description: "Diseños centrados en la experiencia del usuario con interfaces modernas y funcionales."
        },
        {
            id: 2,
            icon: "fi fi-ss-shopping-cart",
            title: "Soluciones E-Commerce",
            description: "Soluciones completas de comercio electrónico optimizadas para conversiones."
        },
        {
            id: 3,
            icon: "fi fi-ss-smartphone",
            title: "Diseño Responsive (móvil)",
            description: "Diseños adaptativos que funcionan perfectamente en cualquier dispositivo."
        },
        {
            id: 4,
            icon: "fi fi-ss-search",
            title: "Optimización SEO",
            description: "Optimización para motores de búsqueda para maximizar tu visibilidad online."
        }
    ];

    const rightFeatures = [
        {
            id: 5,
            icon: "fi fi-ss-laptop",
            title: "Expertise en Tecnologías Modernas",
            description: "Dominio de las tecnologías más avanzadas y frameworks modernos."
        },
        {
            id: 6,
            icon: "fi fi-ss-settings",
            title: "Soluciones Personalizadas",
            description: "Soluciones personalizadas adaptadas a las necesidades específicas de tu negocio."
        },
        {
            id: 7,
            icon: "fi fi-ss-comment",
            title: "Comunicación Transparente",
            description: "Comunicación clara y transparente durante todo el proceso de desarrollo."
        },
        {
            id: 8,
            icon: "fi fi-ss-clock",
            title: "Compromiso con los Plazos",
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
                   
                    
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] animate-pulse">
                            ¿Por qué
                        </span>
                        <br />
                        <span className="text-white">trabajar con nosotros?</span>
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
                                    flex items-center space-x-6 p-6 rounded-2xl transition-all duration-300 cursor-pointer
                                    ${activeFeature === feature.id 
                                        ? 'bg-gradient-to-r from-[#25a86b]/20 to-transparent border-l-4 border-[#25a86b] shadow-lg' 
                                        : 'hover:bg-gray-800/30'
                                    }
                                `}>
                                    <div className="flex-shrink-0">
                                        <div className={`
                                            w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-300
                                            ${activeFeature === feature.id 
                                                ? 'bg-[#25a86b] scale-110' 
                                                : 'bg-gray-800/50 group-hover:bg-[#25a86b]/20'
                                            }
                                        `}>
                                            <i className={`${feature.icon} text-2xl transition-colors duration-300 ${activeFeature === feature.id ? 'text-white' : 'text-[#25a86b] group-hover:text-white'}`}></i>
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
                                <button
                                    onClick={handleObtenerCotizacion}
                                    className="bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] hover:from-[#1a8a54] hover:to-[#25a86b] text-white font-semibold px-8 py-3 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 hover:shadow-[#25a86b]/25 group-hover:animate-pulse cursor-pointer"
                                >
                                    Obtener Cotización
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
                                    flex items-center space-x-6 p-6 rounded-2xl transition-all duration-300 cursor-pointer
                                    ${activeFeature === feature.id 
                                        ? 'bg-gradient-to-l from-[#25a86b]/20 to-transparent border-r-4 border-[#25a86b] shadow-lg' 
                                        : 'hover:bg-gray-800/30'
                                    }
                                `}>
                                    <div className="flex-shrink-0">
                                        <div className={`
                                            w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-300
                                            ${activeFeature === feature.id 
                                                ? 'bg-[#25a86b] scale-110' 
                                                : 'bg-gray-800/50 group-hover:bg-[#25a86b]/20'
                                            }
                                        `}>
                                            <i className={`${feature.icon} text-2xl transition-colors duration-300 ${activeFeature === feature.id ? 'text-white' : 'text-[#25a86b] group-hover:text-white'}`}></i>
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

                
            </div>
        </section>
    );
};

export default WhyWorkingWithUs;
