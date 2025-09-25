import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackSectionView, trackButtonClick, trackPortfolioView } from '../../utils/analytics';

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

    const handleProjectClick = (projectTitle: string, projectUrl?: string) => {
        console.log('Botón clickeado:', projectTitle); // Para debug
        trackPortfolioView(projectTitle);
        
        // Si el proyecto tiene URL específica, usarla; si no, usar la URL por defecto
        const url = projectUrl || 'https://vitalis-clinic-health-hub.lovable.app';
        window.open(url, '_blank');
    };

    const featuredProjects = [
        {
            id: 1,
            title: "Qualyzer Elevate QA",
            category: "Testing & QA",
            description: "Plataforma avanzada de testing y aseguramiento de calidad con herramientas automatizadas",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "TypeScript", "Testing"],
            metrics: {
                efficiency: "+300%",
                bugs: "-85%",
                quality: "99.8%"
            },
            url: "https://qualyzer-elevate-qa.vercel.app/"
        },
        {
            id: 2,
            title: "Qualyzer Growth Hub",
            category: "Business Analytics",
            description: "Centro de crecimiento empresarial con métricas avanzadas y dashboard ejecutivo",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Charts.js", "Analytics"],
            metrics: {
                growth: "+250%",
                insights: "500+",
                accuracy: "99.5%"
            },
            url: "https://qualyzer-growth-hub.vercel.app/"
        },
        {
            id: 3,
            title: "Vitalis Clinic Health Hub",
            category: "Salud",
            description: "Sistema integral de gestión médica con citas online, expedientes digitales y telemedicina",
            image: "/portafolio/clinica.png",
            tags: ["React", "Node.js", "Stripe"],
            metrics: {
                patients: "+400%",
                efficiency: "+200%",
                satisfaction: "4.9/5"
            },
            url: "https://vitalis-clinic-health-hub.vercel.app/"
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
                            <linearGradient id="line-gradient-portfolio" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                                <stop offset="50%" style={{stopColor: "#25a86b", stopOpacity: 1}} />
                                <stop offset="100%" style={{stopColor: "#25a86b", stopOpacity: 0}} />
                            </linearGradient>
                        </defs>
                        <line x1="0%" y1="20%" x2="100%" y2="20%" stroke="url(#line-gradient-portfolio)" strokeWidth="1" className="animate-pulse" />
                        <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="url(#line-gradient-portfolio)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1s"}} />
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
                {/* Header principal */}
                <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                       
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        <span className="text-[#25a86b]">
                            Proyectos que
                        </span>
                        <br />
                        <span className="text-white">Transforman Negocios</span>
                    </h2>
                    
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Cada proyecto es una historia de éxito. Descubre cómo hemos ayudado a empresas como la tuya a alcanzar sus objetivos digitales.
                    </p>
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
                                <div className="grid grid-cols-3 gap-2 text-center mb-4">
                                    {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                                        <div key={metricIndex} className="bg-gray-700/30 rounded-lg p-2">
                                            <div className="text-sm font-bold text-[#25a86b]">{value}</div>
                                            <div className="text-xs text-gray-500 capitalize">{key}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Botón de ver proyecto */}
                                <button
                                    className="w-full bg-gradient-to-r from-[#25a86b]/20 to-[#25a86b]/10 hover:from-[#25a86b]/30 hover:to-[#25a86b]/20 text-[#25a86b] font-medium py-2 px-4 rounded-lg transition-all duration-300 border border-[#25a86b]/30 hover:border-[#25a86b]/50 relative z-10 cursor-pointer"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleProjectClick(project.title, project.url);
                                    }}
                                    type="button"
                                >
                                    Ver Proyecto →
                                </button>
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
                            className="bg-[#25a86b] hover:bg-[#1a8a54] text-white font-semibold px-10 py-4 rounded-lg transition-colors duration-300 cursor-pointer border-none focus:outline-none focus:ring-2 focus:ring-[#25a86b]/50 focus:ring-offset-2 focus:ring-offset-gray-900"
                        >
                            <span className="flex items-center">
                                <i className="fi fi-ss-eye mr-3 text-lg"></i>
                                Ver Portafolio Completo
                                <i className="fi fi-ss-arrow-right ml-3 text-lg"></i>
                            </span>
                        </button>
                    </div>
                    
                    
                </div>
            </div>
        </section>
    );
};

export default PortfolioShowcase;
