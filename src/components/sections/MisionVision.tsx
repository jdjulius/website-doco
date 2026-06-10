import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const MisionVision: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [selectedTab, setSelectedTab] = useState<'mision' | 'vision'>('mision');
    const [isTransitioning, setIsTransitioning] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('mision_vision');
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

    const handleTabChange = (tab: 'mision' | 'vision') => {
        if (tab === selectedTab) return;
        setIsTransitioning(true);
        setTimeout(() => {
            setSelectedTab(tab);
            setIsTransitioning(false);
        }, 200);
    };

    const data = {
        mision: {
            title: "MISIÓN",
            subtitle: "Sitios que funcionan como herramientas de negocio",
            description: "Creamos sitios web que funcionan como herramientas de negocio, no como tarjetas de presentación. Cada proyecto empieza con una conversación honesta sobre objetivos y termina cuando los resultados son medibles.",
            image: "🎯",
            features: [
                {
                    title: "Tecnología que no caduca",
                    description: "Trabajamos con un stack moderno que escala con tu negocio — no construimos sitios que tendrás que rehacer en 2 años.",
                    icon: "⚡"
                },
                {
                    title: "Dos rondas de revisión antes de publicar",
                    description: "Cada proyecto pasa por revisión de diseño y pruebas funcionales antes de tocar código de producción.",
                    icon: "✓"
                },
                {
                    title: "KPIs acordados antes de empezar",
                    description: "Antes de empezar, acordamos contigo cómo se ve el éxito. Al cerrar, revisamos juntos si lo logramos.",
                    icon: "📊"
                }
            ],
            metrics: [
                { value: "500+", label: "Proyectos Exitosos" },
                { value: "99%", label: "Clientes Satisfechos" },
                { value: "5+", label: "Años de Experiencia" }
            ]
        },
        vision: {
            title: "VISIÓN",
            subtitle: "Liderando el Futuro Digital",
            description: "Ser la empresa de desarrollo web más innovadora y confiable, reconocida por crear soluciones digitales que definen estándares de excelencia y transforman industrias completas.",
            image: "👁️",
            features: [
                {
                    title: "Liderazgo Global",
                    description: "Expandir nuestra influencia para impactar positivamente empresas en todo el mundo.",
                    icon: "🌍"
                },
                {
                    title: "Tecnología Emergente",
                    description: "Pioneros en la adopción e implementación de tecnologías disruptivas.",
                    icon: "⚡"
                },
                {
                    title: "Legado Duradero",
                    description: "Construir un ecosistema digital que perdure y evolucione con el tiempo.",
                    icon: "🏗️"
                }
            ],
            metrics: [
                { value: "2030", label: "Meta Global" },
                { value: "100+", label: "Tecnologías Dominadas" },
                { value: "∞", label: "Posibilidades" }
            ]
        }
    };

    const currentData = data[selectedTab];

    return (
        <section id="mision-vision" ref={sectionRef} className="relative py-24 bg-[#2f3240] overflow-hidden">
            {/* Fondo dinámico */}
            <div className="absolute inset-0">
                {/* Ondas animadas */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#25a86b] to-transparent animate-pulse"></div>
                    <div className="absolute top-2/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#25a86b]/50 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-3/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#25a86b]/30 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* Hexágonos flotantes */}
                <div className="absolute inset-0 opacity-10">
                    {[...Array(8)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute"
                            style={{
                                left: `${20 + (i * 15)}%`,
                                top: `${10 + (i % 3) * 30}%`,
                                animation: `float ${3 + i * 0.5}s ease-in-out infinite`
                            }}
                        >
                            <div className="w-8 h-8 bg-[#25a86b] transform rotate-45 opacity-50"></div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header minimalista */}
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-light text-white mb-4 tracking-wide">
                        Nuestros <span className="font-bold text-[#25a86b]">Fundamentos</span>
                    </h2>
                    <div className="w-24 h-1 bg-[#25a86b] mx-auto rounded-full"></div>
                </div>

                {/* Navegación de pestañas moderna */}
                <div className={`flex justify-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
                    <div className="relative bg-[#1a1a1a]/50 backdrop-blur-lg rounded-full p-2 border border-[#25a86b]/20">
                        <div
                            className={`absolute top-2 bottom-2 w-1/2 bg-[#25a86b] rounded-full transition-transform duration-500 ease-out ${
                                selectedTab === 'vision' ? 'translate-x-full' : 'translate-x-0'
                            }`}
                        ></div>
                        <button
                            onClick={() => handleTabChange('mision')}
                            className={`relative z-10 px-12 py-4 rounded-full font-semibold text-lg transition-colors duration-300 ${
                                selectedTab === 'mision' ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                            }`}
                        >
                            MISIÓN
                        </button>
                        <button
                            onClick={() => handleTabChange('vision')}
                            className={`relative z-10 px-12 py-4 rounded-full font-semibold text-lg transition-colors duration-300 ${
                                selectedTab === 'vision' ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                            }`}
                        >
                            VISIÓN
                        </button>
                    </div>
                </div>

                {/* Contenido principal */}
                <div className={`transition-all duration-700 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                    {/* Hero section */}
                    <div className="text-center mb-16">
                        <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                            {currentData.description}
                        </p>
                    </div>

                   
                    {/* Características en grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {currentData.features.map((feature, index) => (
                            <div
                                key={index}
                                className="group relative"
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                {/* Línea conectora */}
                                {index < currentData.features.length - 1 && (
                                    <div className="hidden md:block absolute top-16 left-full w-8 h-px bg-gradient-to-r from-[#25a86b] to-transparent"></div>
                                )}
                                
                                <div className="relative bg-[#1a1a1a]/20 backdrop-blur-sm rounded-2xl p-8 border border-[#25a86b]/10 hover:border-[#25a86b]/30 transition-all duration-500 hover:-translate-y-2">
                                    <div className="text-center">
                                        <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                            {feature.icon}
                                        </div>
                                        <h4 className="text-xl font-bold text-white mb-4">
                                            {feature.title}
                                        </h4>
                                        <p className="text-gray-400 leading-relaxed">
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

export default MisionVision;
