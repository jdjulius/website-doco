import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView, trackButtonClick } from '../../utils/analytics';

const MisionVision: React.FC = () => {
    const [activeTab, setActiveTab] = useState('mision');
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

    const handleTabClick = (tab: string) => {
        setActiveTab(tab);
        trackButtonClick('mision_vision_tab', tab);
    };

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

    const activeContent = tabContent[activeTab as keyof typeof tabContent];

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

                {/* Tabs */}
                <div className={`flex justify-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
                    <div className="bg-[#f2f2f2]/80 backdrop-blur-lg rounded-2xl p-2 shadow-xl border border-[#e9f7f0]/60">
                        <button
                            onClick={() => handleTabClick('mision')}
                            className={`
                                px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-3
                                ${activeTab === 'mision'
                                    ? 'bg-gradient-to-r from-[#25a86b] to-[#25a86b] text-[#ffffff] shadow-lg transform scale-105'
                                    : 'text-[#0b170b] hover:text-[#25a86b] hover:bg-[#e9f7f0]/40'
                                }
                            `}
                        >
                            <i className="fi fi-ss-target text-xl"></i>
                            <span>Misión</span>
                        </button>
                        <button
                            onClick={() => handleTabClick('vision')}
                            className={`
                                px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-3
                                ${activeTab === 'vision'
                                    ? 'bg-gradient-to-r from-[#25a86b] to-[#25a86b] text-[#ffffff] shadow-lg transform scale-105'
                                    : 'text-[#0b170b] hover:text-[#25a86b] hover:bg-[#e9f7f0]/40'
                                }
                            `}
                        >
                            <i className="fi fi-ss-eye text-xl"></i>
                            <span>Visión</span>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className={`transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`} key={activeTab}>
                    <div className="max-w-6xl mx-auto">
                        {/* Main content card */}
                        <div className="bg-gradient-to-br from-[#e9f7f0]/30 to-[#ffffff] rounded-3xl p-8 md:p-12 shadow-xl border border-[#e9f7f0]/60 mb-12">
                            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                                {/* Icon */}
                                <div className={`flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br ${activeContent.color} flex items-center justify-center shadow-lg`}>
                                    <i className={`${activeContent.icon} text-3xl text-[#ffffff]`}></i>
                                </div>

                                {/* Content */}
                                <div className="flex-1 text-center lg:text-left">
                                    <h3 className="text-3xl md:text-4xl font-bold text-[#0b170b] mb-6">
                                        {activeContent.title}
                                    </h3>
                                    <p className="text-lg text-gray-600 leading-relaxed">
                                        {activeContent.content}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Features grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {activeContent.features.map((feature, index) => (
                                <div
                                    key={feature.title}
                                    className={`
                                        bg-[#ffffff] rounded-2xl p-6 shadow-lg border border-[#e9f7f0]/60
                                        hover:shadow-xl hover:-translate-y-1 transition-all duration-300
                                        opacity-0 animate-fade-in-up
                                    `}
                                    style={{
                                        animationDelay: `${index * 100}ms`,
                                        animationFillMode: 'forwards'
                                    }}
                                >
                                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${activeContent.color} flex items-center justify-center mb-4 shadow-md`}>
                                        <i className={`${feature.icon} text-xl text-[#ffffff]`}></i>
                                    </div>
                                    <h4 className="text-xl font-bold text-[#0b170b] mb-3">
                                        {feature.title}
                                    </h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MisionVision;
