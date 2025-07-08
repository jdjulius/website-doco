import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackSectionView, trackButtonClick } from '../../utils/analytics';

const PortfolioShowcase: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeProject, setActiveProject] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('portfolio_showcase');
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

    const handleViewPortfolio = () => {
        trackButtonClick('portfolio_showcase', 'view_full_portfolio');
        navigate('/portafolio');
    };

    const featuredProjects = [
        {
            id: 1,
            title: "E-commerce Moderno",
            category: "Comercio Electrónico",
            description: "Plataforma completa con sistema de pagos integrado y diseño responsive",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Node.js", "Stripe"],
            metrics: {
                conversion: "+150%",
                sales: "+200%",
                performance: "98/100"
            }
        },
        {
            id: 2,
            title: "Clínica Dental Premium",
            category: "Salud",
            description: "Sistema de citas online con gestión de pacientes y expedientes digitales",
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Vue.js", "PHP", "MySQL"],
            metrics: {
                appointments: "+300%",
                efficiency: "+85%",
                satisfaction: "4.9/5"
            }
        },
        {
            id: 3,
            title: "Restaurante Gourmet",
            category: "Gastronomía",
            description: "Menú digital interactivo con sistema de reservas y delivery online",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["WordPress", "WooCommerce"],
            metrics: {
                orders: "+180%",
                reservations: "+120%",
                revenue: "+250%"
            }
        }
    ];

    const stats = [
        { number: "50+", label: "Proyectos Completados", icon: "fi fi-ss-trophy" },
        { number: "100%", label: "Clientes Satisfechos", icon: "fi fi-ss-heart" },
        { number: "24/7", label: "Soporte Técnico", icon: "fi fi-ss-headset" },
        { number: "98%", label: "Performance Score", icon: "fi fi-ss-chart-line-up" }
    ];

    return (
        <section id="portfolio-showcase" ref={sectionRef} className="relative py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
            {/* Efectos de fondo innovadores */}
            <div className="absolute inset-0">
                {/* Gradientes dinámicos */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#25a86b]/10 via-transparent to-[#25a86b]/5"></div>
                <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-l from-[#25a86b]/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-gradient-to-r from-[#25a86b]/15 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                
                {/* Grid pattern futurista */}
                <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full" style={{
                        backgroundImage: `
                            linear-gradient(rgba(37, 168, 107, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(37, 168, 107, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '60px 60px'
                    }}></div>
                </div>

                {/* Formas geométricas flotantes */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-20 h-20 border-2 border-[#25a86b]/30 rotate-45 animate-pulse"></div>
                    <div className="absolute top-1/3 right-20 w-16 h-16 border-2 border-[#25a86b]/30 rounded-full animate-bounce"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-24 h-24 border-2 border-[#25a86b]/20 rotate-12 animate-pulse" style={{animationDelay: "1s"}}></div>
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header principal */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Badge innovador */}
                    <div className="inline-flex items-center px-6 py-3 bg-[#25a86b]/20 border border-[#25a86b]/30 rounded-full mb-8 backdrop-blur-sm">
                        <div className="w-3 h-3 bg-[#25a86b] rounded-full mr-3 animate-pulse"></div>
                        <span className="text-[#25a86b] text-sm font-medium">Nuestros Trabajos Destacados</span>
                    </div>
                    
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] animate-pulse">
                            Proyectos que
                        </span>
                        <br />
                        <span className="text-white">Transforman Negocios</span>
                    </h2>
                    
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Cada proyecto es una historia de éxito. Descubre cómo hemos ayudado a empresas como la tuya a alcanzar sus objetivos digitales.
                    </p>
                </div>

                {/* Stats animados */}
                <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '200ms'}}>
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500 hover:scale-105"
                            style={{animationDelay: `${index * 100}ms`}}
                        >
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <i className={`${stat.icon} text-white text-xl`}></i>
                                </div>
                                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                                <div className="text-gray-400 text-sm">{stat.label}</div>
                            </div>
                            
                            {/* Efecto de brillo */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#25a86b]/5 via-transparent to-[#25a86b]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    ))}
                </div>

                {/* Proyectos destacados */}
                <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '400ms'}}>
                    {featuredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
                            onMouseEnter={() => setActiveProject(project.id)}
                            onMouseLeave={() => setActiveProject(null)}
                        >
                            {/* Imagen del proyecto */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                                
                                {/* Badge de categoría */}
                                <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] rounded-full text-white text-xs font-medium">
                                    {project.category}
                                </div>
                            </div>

                            {/* Contenido */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#25a86b] transition-colors duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tags tecnológicos */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span
                                            key={tagIndex}
                                            className="px-2 py-1 bg-gray-700/50 text-[#25a86b] text-xs rounded-lg border border-gray-600/50"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Métricas de éxito */}
                                <div className="grid grid-cols-3 gap-2 text-center">
                                    {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                                        <div key={metricIndex} className="bg-gray-700/30 rounded-lg p-2">
                                            <div className="text-sm font-bold text-[#25a86b]">{value}</div>
                                            <div className="text-xs text-gray-500 capitalize">{key}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Efecto de brillo animado */}
                            <div className={`absolute inset-0 bg-gradient-to-r from-[#25a86b]/10 via-transparent to-[#25a86b]/10 transition-opacity duration-300 ${
                                activeProject === project.id ? 'opacity-100' : 'opacity-0'
                            }`}></div>
                        </div>
                    ))}
                </div>

                {/* CTA Principal */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '600ms'}}>
                    <div className="relative inline-block">
                        <button
                            onClick={handleViewPortfolio}
                            className="group relative bg-gradient-to-r from-[#25a86b] via-[#2dd4bf] to-[#25a86b] hover:from-[#1a8a54] hover:to-[#25a86b] text-white font-bold px-12 py-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#25a86b]/25 transform"
                        >
                            <span className="relative z-10 flex items-center">
                                <i className="fi fi-ss-eye mr-3 text-lg group-hover:scale-110 transition-transform duration-300"></i>
                                Ver Portafolio Completo
                                <i className="fi fi-ss-arrow-right ml-3 text-lg group-hover:translate-x-1 transition-transform duration-300"></i>
                            </span>
                            
                            {/* Efecto de onda */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#25a86b] to-[#2dd4bf] rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
                        </button>
                        
                        {/* Partículas flotantes alrededor del botón */}
                        <div className="absolute inset-0 pointer-events-none">
                            {[...Array(6)].map((_, i) => (
                                <div
                                    key={i}
                                    className="absolute w-2 h-2 bg-[#25a86b] rounded-full animate-ping"
                                    style={{
                                        left: `${20 + Math.random() * 60}%`,
                                        top: `${20 + Math.random() * 60}%`,
                                        animationDelay: `${Math.random() * 2}s`,
                                        animationDuration: `${2 + Math.random()}s`
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                    
                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                        Descubre más de 50 proyectos exitosos y encuentra la inspiración para tu próximo proyecto digital.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PortfolioShowcase;
