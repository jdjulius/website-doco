import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const MarketingCompliance: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeStep, setActiveStep] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('marketing_compliance');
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

    const tenets = [
        {
            id: 1,
            icon: "🎯",
            title: "Discover",
            description: "Find potential regulatory or brand compliance issues within content created and shared by internal teams or third party partners that manual reviews or spot checks don't find using our sophisticated crawler, the Kraken",
            features: [
                "Automated content scanning",
                "Advanced AI detection",
                "Real-time risk identification",
                "Comprehensive coverage"
            ]
        },
        {
            id: 2,
            icon: "👁️",
            title: "Monitor",
            description: "Continuously monitor all marketing content and partners for regulatory and brand compliance across channels like the web, social, email, or call centers using our powerful AI automation to enable scalable compliance oversight",
            features: [
                "24/7 monitoring system",
                "Multi-channel coverage",
                "Intelligent automation",
                "Scalable oversight"
            ]
        },
        {
            id: 3,
            icon: "⚡",
            title: "Act",
            description: "In a digital world, compliance needs to be always on to flag and act on issues before they have the chance to become more chronic. Use our platform to remediate and document potential violations efficiently and proactively",
            features: [
                "Instant alerts & notifications",
                "Automated remediation",
                "Complete documentation",
                "Proactive response"
            ]
        }
    ];

    return (
        <section id="marketing-compliance" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#1e3a5f] via-[#2d4a73] to-[#1e3a5f] overflow-hidden">
            {/* Bordes laterales decorativos */}
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-[#4fc3f7]/50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[#4fc3f7]/50 to-transparent"></div>
            
            {/* Bordes laterales más anchos con gradiente */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#4fc3f7]/5 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#4fc3f7]/5 to-transparent pointer-events-none"></div>
            
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Partículas flotantes */}
                <div className="absolute inset-0 opacity-15">
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${2 + Math.random() * 2}s`
                            }}
                        ></div>
                    ))}
                </div>
                
                {/* Líneas de conexión */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="line-gradient-white" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: "#ffffff", stopOpacity: 0}} />
                                <stop offset="50%" style={{stopColor: "#ffffff", stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: "#ffffff", stopOpacity: 0}} />
                            </linearGradient>
                        </defs>
                        <line x1="20%" y1="50%" x2="80%" y2="50%" stroke="url(#line-gradient-white)" strokeWidth="2" className="animate-pulse" />
                    </svg>
                </div>
                
                {/* Gradientes de fondo */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                {/* Contenedor interno con bordes adicionales */}
                <div className="relative">
                    {/* Bordes internos sutiles */}
                    <div className="absolute inset-y-0 -left-4 w-px bg-gradient-to-b from-transparent via-[#4fc3f7]/20 to-transparent"></div>
                    <div className="absolute inset-y-0 -right-4 w-px bg-gradient-to-b from-transparent via-[#4fc3f7]/20 to-transparent"></div>
                {/* Header principal */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                        3 Tenets of Marketing Compliance{' '}
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#4fc3f7] to-[#29b6f6]">
                            with DogmaCode
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Comprehensive compliance solutions designed to protect your brand and ensure regulatory adherence across all marketing channels
                    </p>
                </div>

                {/* Grid de los 3 tenets */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {tenets.map((tenet, index) => (
                        <div
                            key={tenet.id}
                            className={`
                                group relative transition-all duration-700
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                            `}
                            style={{
                                animationDelay: isVisible ? `${600 + index * 200}ms` : '0s',
                            }}
                            onMouseEnter={() => setActiveStep(index)}
                            onMouseLeave={() => setActiveStep(null)}
                        >
                            {/* Línea de conexión (solo entre elementos) */}
                            {index < tenets.length - 1 && (
                                <div className="hidden lg:block absolute top-16 left-full w-8 h-0.5 bg-gradient-to-r from-white/50 to-transparent z-10"></div>
                            )}

                            {/* Card principal */}
                            <div className={`
                                relative bg-gradient-to-br from-[#ffffff]/15 to-[#ffffff]/5 backdrop-blur-lg 
                                rounded-3xl p-8 border border-white/20 hover:border-white/40
                                transition-all duration-500 cursor-pointer h-full
                                hover:scale-105 hover:-translate-y-4 hover:shadow-2xl hover:shadow-white/10
                                ${activeStep === index ? 'scale-105 -translate-y-4 shadow-2xl shadow-white/10' : ''}
                            `}>
                                {/* Número del step */}
                                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#4fc3f7] to-[#29b6f6] rounded-full flex items-center justify-center shadow-lg">
                                    <span className="text-white font-bold text-lg">{tenet.id}</span>
                                </div>

                                {/* Icono principal */}
                                <div className="text-center mb-6">
                                    <div className={`
                                        w-20 h-20 mx-auto bg-gradient-to-br from-white/20 to-white/10 
                                        rounded-2xl flex items-center justify-center mb-4
                                        transition-all duration-300 group-hover:scale-110 group-hover:rotate-12
                                        ${activeStep === index ? 'animate-bounce' : ''}
                                    `}>
                                        <span className="text-4xl">{tenet.icon}</span>
                                    </div>
                                </div>

                                {/* Título */}
                                <h3 className={`
                                    text-2xl font-bold text-center mb-6 transition-colors duration-300
                                    ${activeStep === index ? 'text-[#4fc3f7]' : 'text-white'}
                                `}>
                                    {tenet.title}
                                </h3>

                                {/* Descripción */}
                                <p className="text-gray-300 leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">
                                    {tenet.description}
                                </p>

                                {/* Features list */}
                                <div className="space-y-2">
                                    {tenet.features.map((feature, featureIndex) => (
                                        <div 
                                            key={featureIndex}
                                            className="flex items-center space-x-3 text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300"
                                        >
                                            <div className="w-1.5 h-1.5 bg-[#4fc3f7] rounded-full"></div>
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Progress indicator */}
                                <div className="mt-6 pt-4 border-t border-white/10">
                                    <div className="w-full bg-white/10 rounded-full h-1">
                                        <div className="bg-gradient-to-r from-[#4fc3f7] to-[#29b6f6] h-1 rounded-full transition-all duration-1000 group-hover:animate-pulse" style={{width: `${(index + 1) * 33.33}%`}}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Proceso completo visual */}
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    <div className="bg-gradient-to-r from-[#ffffff]/10 to-[#ffffff]/5 rounded-2xl p-8 border border-white/20">
                        <h3 className="text-2xl font-bold text-white mb-6">
                            Complete Compliance Workflow
                        </h3>
                        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
                            {["Discover", "Monitor", "Act"].map((step, index) => (
                                <React.Fragment key={step}>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-8 h-8 bg-[#4fc3f7] rounded-full flex items-center justify-center text-white text-sm font-bold">
                                            {index + 1}
                                        </div>
                                        <span className="text-white font-medium">{step}</span>
                                    </div>
                                    {index < 2 && (
                                        <div className="hidden md:block w-12 h-0.5 bg-gradient-to-r from-[#4fc3f7] to-[#29b6f6]"></div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Métricas de efectividad */}
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1400ms'}}>
                    {[
                        { metric: "98%", label: "Compliance Rate", description: "Automated detection accuracy" },
                        { metric: "85%", label: "Faster Response", description: "Issue resolution time" },
                        { metric: "100+", label: "Channels Monitored", description: "Comprehensive coverage" }
                    ].map((stat, index) => (
                        <div 
                            key={stat.label}
                            className="text-center bg-gradient-to-br from-[#ffffff]/10 to-[#ffffff]/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 group"
                        >
                            <div className="text-4xl font-bold text-[#4fc3f7] mb-2 group-hover:scale-110 transition-transform duration-300">
                                {stat.metric}
                            </div>
                            <div className="text-lg font-semibold text-white mb-1">
                                {stat.label}
                            </div>
                            <div className="text-sm text-gray-400">
                                {stat.description}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action final */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1600ms'}}>
                    <div className="inline-block bg-gradient-to-r from-[#4fc3f7]/10 to-[#29b6f6]/10 rounded-2xl p-8 border border-[#4fc3f7]/20">
                        <h3 className="text-3xl font-bold text-white mb-4">
                            Ready to Transform Your Compliance Strategy?
                        </h3>
                        <p className="text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Implement our proven 3-tenet approach to marketing compliance and protect your brand while scaling your business with confidence.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-[#4fc3f7] hover:bg-[#29b6f6] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 hover:shadow-[#4fc3f7]/25">
                                Start Compliance Assessment
                            </button>
                            <button className="border-2 border-[#4fc3f7] text-[#4fc3f7] hover:bg-[#4fc3f7] hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Request Demo
                            </button>
                        </div>
                    </div>
                </div>
                
                </div> {/* Cierre del contenedor interno con bordes */}
            </div> {/* Cierre del contenedor principal */}
        </section>
    );
};

export default MarketingCompliance;
