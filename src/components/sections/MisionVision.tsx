import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView, trackButtonClick } from '../../utils/analytics';

const MisionVision: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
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

    const tabContent = {
        mision: {
            title: "Nuestra Misión",
            icon: "fi fi-ss-target",
            content: "Transformar ideas en soluciones digitales extraordinarias que impulsen el crecimiento de nuestros clientes. Nos comprometemos a ofrecer desarrollo web de alta calidad, innovador y personalizado, utilizando las tecnologías más avanzadas para crear experiencias digitales que generen resultados reales y duraderos.",
            features: [
                {
                    icon: "fi fi-ss-rocket",
                    title: "Innovación Constante",
                    description: "Mantenemos nuestras habilidades al día con las últimas tendencias y tecnologías del desarrollo web."
                },
                {
                    icon: "fi fi-ss-user-headset",
                    title: "Servicio Personalizado",
                    description: "Cada proyecto es único y lo tratamos con la atención personalizada que merece."
                },
                {
                    icon: "fi fi-ss-chart-line-up",
                    title: "Resultados Medibles",
                    description: "Nos enfocamos en crear soluciones que generen un impacto real en el negocio de nuestros clientes."
                }
            ],
            color: "from-[#25a86b] to-[#25a86b]"
        },
        vision: {
            title: "Nuestra Visión",
            icon: "fi fi-ss-eye",
            content: "Ser la empresa líder en desarrollo web que empresas de todos los tamaños elijan para materializar su presencia digital. Aspiramos a ser reconocidos por nuestra excelencia técnica, creatividad e innovación, creando un ecosistema digital donde cada proyecto se convierta en una historia de éxito.",
            features: [
                {
                    icon: "fi fi-ss-globe",
                    title: "Alcance Global",
                    description: "Expandir nuestros servicios para ayudar a empresas de todo el mundo a crecer digitalmente."
                },
                {
                    icon: "fi fi-ss-lightbulb-on",
                    title: "Liderazgo Tecnológico",
                    description: "Ser pioneros en la adopción e implementación de nuevas tecnologías web."
                },
                {
                    icon: "fi fi-ss-users",
                    title: "Comunidad Digital",
                    description: "Construir una comunidad sólida de clientes satisfechos y colaboradores comprometidos."
                }
            ],
            color: "from-[#0b170b] to-[#25a86b]"
        }
    };

    return (
        <section id="mision-vision" ref={sectionRef} className="py-20 bg-[#ffffff]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="inline-block relative mb-6">
                        <h2 className="text-5xl md:text-6xl font-bold text-[#0b170b]">
                            Nuestros Valores
                        </h2>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-[#25a86b] rounded-full"></div>
                    </div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Los principios que guían cada decisión y nos impulsan hacia la excelencia
                    </p>
                </div>

                {/* Horizontal Layout for Mision and Vision */}
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
                        
                        {/* Mision Card */}
                        <div className="bg-gradient-to-br from-[#e9f7f0]/30 to-[#ffffff] rounded-3xl p-8 shadow-xl border border-[#e9f7f0]/60 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                            <div className="flex flex-col items-center text-center">
                                {/* Icon */}
                                <div className="flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-[#25a86b] to-[#25a86b] flex items-center justify-center shadow-lg mb-6">
                                    <i className="fi fi-ss-target text-3xl text-[#ffffff]"></i>
                                </div>

                                {/* Title */}
                                <h3 className="text-3xl md:text-4xl font-bold text-[#0b170b] mb-6">
                                    Nuestra Misión
                                </h3>

                                {/* Content */}
                                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                                    {tabContent.mision.content}
                                </p>

                                {/* Features */}
                                <div className="space-y-6 w-full">
                                    {tabContent.mision.features.map((feature, index) => (
                                        <div
                                            key={feature.title}
                                            className="bg-[#ffffff]/60 rounded-xl p-4 border border-[#e9f7f0]/40"
                                        >
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#25a86b] to-[#25a86b] flex items-center justify-center shadow-md flex-shrink-0">
                                                    <i className={`${feature.icon} text-lg text-[#ffffff]`}></i>
                                                </div>
                                                <div className="text-left">
                                                    <h4 className="text-lg font-bold text-[#0b170b] mb-1">
                                                        {feature.title}
                                                    </h4>
                                                    <p className="text-sm text-gray-600">
                                                        {feature.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Vision Card */}
                        <div className="bg-gradient-to-br from-[#e9f7f0]/30 to-[#ffffff] rounded-3xl p-8 shadow-xl border border-[#e9f7f0]/60 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                            <div className="flex flex-col items-center text-center">
                                {/* Icon */}
                                <div className="flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-[#25a86b] to-[#25a86b] flex items-center justify-center shadow-lg mb-6">
                                    <i className="fi fi-ss-eye text-3xl text-[#ffffff]"></i>
                                </div>

                                {/* Title */}
                                <h3 className="text-3xl md:text-4xl font-bold text-[#0b170b] mb-6">
                                    Nuestra Visión
                                </h3>

                                {/* Content */}
                                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                                    {tabContent.vision.content}
                                </p>

                                {/* Features */}
                                <div className="space-y-6 w-full">
                                    {tabContent.vision.features.map((feature, index) => (
                                        <div
                                            key={feature.title}
                                            className="bg-[#ffffff]/60 rounded-xl p-4 border border-[#e9f7f0]/40"
                                        >
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#25a86b] to-[#25a86b] flex items-center justify-center shadow-md flex-shrink-0">
                                                    <i className={`${feature.icon} text-lg text-[#ffffff]`}></i>
                                                </div>
                                                <div className="text-left">
                                                    <h4 className="text-lg font-bold text-[#0b170b] mb-1">
                                                        {feature.title}
                                                    </h4>
                                                    <p className="text-sm text-gray-600">
                                                        {feature.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MisionVision;
