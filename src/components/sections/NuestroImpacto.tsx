import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const NuestroImpacto: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('nuestro_impacto');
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

    return (
        <section id="nuestro-impacto" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#0b170b] via-[#1a1a1a] to-[#0b170b] overflow-hidden">
            {/* Bordes laterales decorativos */}
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-[#25a86b]/50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[#25a86b]/50 to-transparent"></div>
            
            {/* Bordes laterales más anchos con gradiente */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#25a86b]/5 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#25a86b]/5 to-transparent pointer-events-none"></div>
            
            {/* Efectos de fondo futuristas */}
            <div className="absolute inset-0">
                {/* Partículas flotantes */}
                <div className="absolute inset-0 opacity-30">
                    {[...Array(15)].map((_, i) => (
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
                
                {/* Círculos de gradiente */}
                <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#25a86b]/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-[#25a86b]/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'linear-gradient(#25a86b 1px, transparent 1px), linear-gradient(90deg, #25a86b 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                {/* Contenedor interno con bordes adicionales */}
                <div className="relative">
                    {/* Bordes internos sutiles */}
                    <div className="absolute inset-y-0 -left-4 w-px bg-gradient-to-b from-transparent via-[#25a86b]/20 to-transparent"></div>
                    <div className="absolute inset-y-0 -right-4 w-px bg-gradient-to-b from-transparent via-[#25a86b]/20 to-transparent"></div>
                {/* Header principal */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="inline-block relative mb-8">
                        <h2 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="text-white">Nuestro</span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
                                Impacto
                            </span>
                        </h2>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-[#25a86b] rounded-full"></div>
                    </div>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Los números que demuestran nuestro compromiso con la excelencia y 
                        <span className="text-[#25a86b] font-semibold"> la transformación digital exitosa</span>
                    </p>
                </div>

                {/* Estadísticas principales en grid mejorado */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {[
                        { 
                            number: '150+', 
                            label: 'Proyectos', 
                            sublabel: 'Completados Exitosamente',
                            icon: '🚀',
                            color: 'from-blue-500 to-cyan-500'
                        },
                        { 
                            number: '50+', 
                            label: 'Clientes', 
                            sublabel: 'Satisfechos Globalmente',
                            icon: '👥',
                            color: 'from-green-500 to-emerald-500'
                        },
                        { 
                            number: '99.8%', 
                            label: 'Uptime', 
                            sublabel: 'Garantía de Disponibilidad',
                            icon: '⚡',
                            color: 'from-yellow-500 to-orange-500'
                        },
                        { 
                            number: '24/7', 
                            label: 'Soporte', 
                            sublabel: 'Técnico Especializado',
                            icon: '🛠️',
                            color: 'from-purple-500 to-pink-500'
                        }
                    ].map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`
                                group relative bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] rounded-2xl p-6 
                                border border-[#25a86b]/20 hover:border-[#25a86b]/50 
                                transition-all duration-500 cursor-pointer
                                hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#25a86b]/20
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                            `}
                            style={{ transitionDelay: isVisible ? `${200 + index * 100}ms` : '0s' }}
                        >
                            {/* Gradiente de fondo dinámico */}
                            <div className={`
                                absolute inset-0 rounded-2xl transition-all duration-500 opacity-0 group-hover:opacity-20
                                bg-gradient-to-br ${stat.color}
                            `}></div>

                            {/* Contenido */}
                            <div className="relative z-10 text-center">
                                {/* Icono */}
                                <div className="text-4xl mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                                    {stat.icon}
                                </div>

                                {/* Número principal */}
                                <div className="text-3xl md:text-4xl font-bold text-[#25a86b] mb-2 group-hover:scale-110 transition-transform duration-300">
                                    {stat.number}
                                </div>

                                {/* Label principal */}
                                <div className="text-lg font-semibold text-white mb-1 group-hover:text-[#25a86b] transition-colors duration-300">
                                    {stat.label}
                                </div>

                                {/* Sublabel */}
                                <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                                    {stat.sublabel}
                                </div>

                                {/* Indicador de progreso */}
                                <div className="mt-4 pt-4 border-t border-[#25a86b]/20">
                                    <div className="w-full bg-gray-700 rounded-full h-1">
                                        <div className={`bg-gradient-to-r ${stat.color} h-1 rounded-full w-full transition-all duration-1000 group-hover:animate-pulse`}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Métricas adicionales */}
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '800ms'}}>
                    {[
                        {
                            title: "Tiempo de Desarrollo",
                            value: "50% Reducido",
                            description: "Metodologías ágiles y herramientas modernas",
                            icon: "⏱️"
                        },
                        {
                            title: "Performance Web",
                            value: "95+ Score",
                            description: "Optimización y mejores prácticas",
                            icon: "📊"
                        },
                        {
                            title: "ROI Promedio",
                            value: "300%",
                            description: "Retorno de inversión para nuestros clientes",
                            icon: "💰"
                        }
                    ].map((metric, index) => (
                        <div 
                            key={metric.title}
                            className="bg-gradient-to-br from-[#25a86b]/10 to-[#25a86b]/5 rounded-2xl p-6 border border-[#25a86b]/20 hover:border-[#25a86b]/40 transition-all duration-300 group"
                        >
                            <div className="text-center">
                                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                                    {metric.icon}
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">
                                    {metric.title}
                                </h3>
                                <div className="text-2xl font-bold text-[#25a86b] mb-2">
                                    {metric.value}
                                </div>
                                <p className="text-sm text-gray-400">
                                    {metric.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    <div className="inline-block bg-gradient-to-r from-[#25a86b]/10 to-[#25a86b]/10 rounded-2xl p-8 border border-[#25a86b]/20">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            ¿Listo para ser parte de estos números?
                        </h3>
                        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                            Únete a nuestros clientes exitosos y transforma tu presencia digital con resultados medibles y extraordinarios.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-[#25a86b] hover:bg-[#1a8a54] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Iniciar mi Proyecto
                            </button>
                            <button className="border-2 border-[#25a86b] text-[#25a86b] hover:bg-[#25a86b] hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Ver Casos de Éxito
                            </button>
                        </div>
                    </div>
                </div>
                
                </div> {/* Cierre del contenedor interno con bordes */}
            </div> {/* Cierre del contenedor principal */}
        </section>
    );
};

export default NuestroImpacto;
