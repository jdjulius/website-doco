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
            <section id="marketing-compliance" ref={sectionRef} className="relative py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
            {/* Efectos de fondo modernos */}
            <div className="absolute inset-0">
                {/* Grid pattern moderno */}
                <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #25a86b 1px, transparent 0)',
                        backgroundSize: '40px 40px'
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
                            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                                <stop offset="50%" style={{stopColor: "#25a86b", stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                            </linearGradient>
                        </defs>
                        <line x1="0%" y1="30%" x2="100%" y2="30%" stroke="url(#line-gradient)" strokeWidth="1" className="animate-pulse" />
                        <line x1="0%" y1="70%" x2="100%" y2="70%" stroke="url(#line-gradient)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1s"}} />
                    </svg>
                </div>
                
                {/* Partículas flotantes modernas */}
                <div className="absolute inset-0 opacity-30">
                    {[...Array(20)].map((_, i) => (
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
                <div className={`text-center mb-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Badge moderno */}
                    <div className="inline-flex items-center px-4 py-2 bg-[#25a86b]/10 border border-[#25a86b]/20 rounded-full mb-8 backdrop-blur-sm">
                        <span className="w-2 h-2 bg-[#25a86b] rounded-full mr-2 animate-pulse"></span>
                        <span className="text-[#25a86b] text-sm font-medium">Marketing Compliance Revolution</span>
                    </div>
                    
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        3 Pilares del{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] animate-pulse">
                            Compliance
                        </span>
                        <br />
                        <span className="text-4xl md:text-5xl text-gray-300 font-light">
                            con DogmaCode
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Soluciones integrales de compliance diseñadas para proteger tu marca y garantizar el cumplimiento normativo en todos los canales de marketing
                    </p>
                </div>

                {/* Grid de los 3 pilares modernizado */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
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
                            {/* Línea de conexión moderna */}
                            {index < tenets.length - 1 && (
                                <div className="hidden lg:block absolute top-24 left-full w-8 h-0.5 bg-gradient-to-r from-[#25a86b]/70 via-[#2dd4bf]/50 to-transparent z-10"></div>
                            )}

                            {/* Card principal modernizada */}
                            <div className={`
                                relative bg-gradient-to-br from-gray-800/50 to-gray-900/30 backdrop-blur-xl
                                rounded-3xl p-8 border border-gray-700/50 hover:border-[#25a86b]/50
                                transition-all duration-500 cursor-pointer h-full group-hover:shadow-2xl
                                hover:scale-[1.02] hover:-translate-y-2 hover:shadow-[#25a86b]/20
                                ${activeStep === index ? 'scale-[1.02] -translate-y-2 shadow-2xl shadow-[#25a86b]/20 border-[#25a86b]/70' : ''}
                                overflow-hidden
                            `}>
                                {/* Efecto de brillo en hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                {/* Número del step modernizado */}
                                <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-[#25a86b] via-[#2dd4bf] to-[#25a86b] rounded-2xl flex items-center justify-center shadow-xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                    <span className="text-white font-bold text-xl">{tenet.id}</span>
                                </div>

                                {/* Icono principal modernizado */}
                                <div className="relative text-center mb-8">
                                    <div className={`
                                        w-24 h-24 mx-auto bg-gradient-to-br from-[#25a86b]/20 to-[#25a86b]/10 
                                        rounded-3xl flex items-center justify-center mb-6
                                        transition-all duration-500 group-hover:scale-110 group-hover:rotate-6
                                        ${activeStep === index ? 'animate-pulse bg-[#25a86b]/30 scale-110' : ''}
                                        border border-[#25a86b]/30
                                    `}>
                                        <span className="text-5xl filter drop-shadow-lg">{tenet.icon}</span>
                                    </div>
                                </div>

                                {/* Título modernizado */}
                                <h3 className={`
                                    text-2xl font-bold text-center mb-6 transition-all duration-300
                                    ${activeStep === index ? 'text-[#25a86b] scale-105' : 'text-white'}
                                    group-hover:text-[#25a86b]
                                `}>
                                    {tenet.title}
                                </h3>

                                {/* Descripción modernizada */}
                                <p className="text-gray-300 leading-relaxed mb-8 group-hover:text-white transition-colors duration-300 text-center">
                                    {tenet.description}
                                </p>

                                {/* Features list modernizada */}
                                <div className="space-y-3">
                                    {tenet.features.map((feature, featureIndex) => (
                                        <div 
                                            key={featureIndex}
                                            className="flex items-center space-x-3 text-sm text-gray-400 group-hover:text-gray-300 transition-all duration-300 hover:text-[#25a86b]"
                                        >
                                            <div className="w-2 h-2 bg-gradient-to-r from-[#25a86b] to-[#2dd4bf] rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                                            <span className="group-hover:translate-x-1 transition-transform duration-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Progress indicator modernizado */}
                                <div className="mt-8 pt-6 border-t border-gray-700/50">
                                    <div className="w-full bg-gray-700/30 rounded-full h-2 overflow-hidden">
                                        <div className="bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] h-2 rounded-full transition-all duration-1000 group-hover:animate-pulse" style={{width: `${(index + 1) * 33.33}%`}}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Workflow visual modernizado */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    <div className="relative bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-xl rounded-3xl p-10 border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500">
                        {/* Efecto de brillo */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#25a86b]/5 to-transparent rounded-3xl"></div>
                        
                        <h3 className="text-3xl font-bold text-white mb-8 relative">
                            Flujo Completo de Compliance
                        </h3>
                        <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12 relative">
                            {["Discover", "Monitor", "Act"].map((step, index) => (
                                <React.Fragment key={step}>
                                    <div className="flex flex-col items-center space-y-3 group">
                                        <div className="w-16 h-16 bg-gradient-to-br from-[#25a86b] via-[#2dd4bf] to-[#25a86b] rounded-2xl flex items-center justify-center text-white text-lg font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                                            {index + 1}
                                        </div>
                                        <span className="text-white font-semibold text-lg group-hover:text-[#25a86b] transition-colors duration-300">{step}</span>
                                    </div>
                                    {index < 2 && (
                                        <div className="hidden md:block relative">
                                            <div className="w-16 h-1 bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] rounded-full"></div>
                                            <div className="absolute top-0 left-0 w-16 h-1 bg-gradient-to-r from-[#25a86b] to-transparent rounded-full animate-pulse"></div>
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Métricas modernizadas */}
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1400ms'}}>
                    {[
                        { metric: "98%", label: "Tasa de Cumplimiento", description: "Precisión de detección automatizada", icon: "🎯" },
                        { metric: "85%", label: "Respuesta Más Rápida", description: "Tiempo de resolución de problemas", icon: "⚡" },
                        { metric: "100+", label: "Canales Monitoreados", description: "Cobertura integral", icon: "👁️" }
                    ].map((stat, index) => (
                        <div 
                            key={stat.label}
                            className="relative text-center bg-gradient-to-br from-gray-800/50 to-gray-900/30 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 hover:border-[#25a86b]/50 transition-all duration-500 group overflow-hidden"
                        >
                            {/* Efecto de brillo en hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#25a86b]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            {/* Icono */}
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {stat.icon}
                            </div>
                            
                            <div className="text-5xl font-bold text-[#25a86b] mb-3 group-hover:scale-110 transition-transform duration-300 relative">
                                {stat.metric}
                            </div>
                            <div className="text-xl font-semibold text-white mb-2 relative">
                                {stat.label}
                            </div>
                            <div className="text-gray-400 relative group-hover:text-gray-300 transition-colors duration-300">
                                {stat.description}
                            </div>
                            
                            {/* Indicador de progreso */}
                            <div className="mt-6 w-full bg-gray-700/30 rounded-full h-1 overflow-hidden">
                                <div className="bg-gradient-to-r from-[#25a86b] to-[#2dd4bf] h-1 rounded-full transition-all duration-1000 group-hover:animate-pulse" style={{width: `${85 + index * 5}%`}}></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action modernizado */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1600ms'}}>
                    <div className="relative inline-block bg-gradient-to-br from-gray-800/60 to-gray-900/40 backdrop-blur-xl rounded-3xl p-12 border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500 group overflow-hidden">
                        {/* Efecto de brillo animado */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#25a86b]/5 to-transparent -skew-x-12 group-hover:animate-pulse"></div>
                        
                        <h3 className="text-4xl font-bold text-white mb-6 relative">
                            ¿Listo para Transformar tu{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#2dd4bf]">
                                Estrategia de Compliance?
                            </span>
                        </h3>
                        <p className="text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed text-lg relative">
                            Implementa nuestro enfoque probado de 3 pilares para el compliance de marketing y protege tu marca mientras escalas tu negocio con confianza.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center relative">
                            <button className="bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] hover:from-[#1a8a54] hover:to-[#25a86b] text-white font-semibold px-10 py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 hover:shadow-[#25a86b]/25 text-lg group-hover:animate-pulse">
                                Iniciar Evaluación de Compliance
                            </button>
                            <button className="border-2 border-[#25a86b] text-[#25a86b] hover:bg-[#25a86b] hover:text-white font-semibold px-10 py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 backdrop-blur-sm">
                                Solicitar Demo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MarketingCompliance;
