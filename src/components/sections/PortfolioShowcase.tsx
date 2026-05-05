import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackSectionView, trackButtonClick, trackPortfolioView } from '../../utils/analytics';

const PortfolioShowcase: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeProject, setActiveProject] = useState<number | null>(null);
    const [activeFilter, setActiveFilter] = useState('Todos');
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
        trackPortfolioView(projectTitle);
        const url = projectUrl || 'https://vitalis-clinic-health-hub.lovable.app';
        window.open(url, '_blank');
    };

    const allProjects = [
        {
            id: 1,
            title: "Vitalis Clinic Health Hub",
            category: "Salud",
            description: "Sistema integral de gestión médica con citas online, expedientes digitales y telemedicina",
            image: "/portafolio/clinica.png",
            tags: ["React", "Node.js", "Stripe"],
            metrics: { tipo: "Sistema médico", citas: "Online 24/7", calificación: "4.9 / 5" },
            url: "https://vitalis-clinic-health-hub.vercel.app/"
        },
        {
            id: 2,
            title: "Nova ERP Solutions",
            category: "Empresarial",
            description: "Sistema ERP empresarial para gestión integral de recursos y procesos",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "PostgreSQL", "Docker"],
            metrics: { tipo: "ERP a medida", módulos: "8 módulos", usuarios: "Multi-usuario" },
            url: "https://nova-erp-solutions-web.vercel.app/"
        },
        {
            id: 3,
            title: "Lunaris Beauty Glow",
            category: "Belleza",
            description: "Spa y centro de belleza con reservas online y catálogo de tratamientos",
            image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Next.js", "Tailwind", "Booking"],
            metrics: { tipo: "Sitio + reservas", pagos: "Integrados", entrega: "3 semanas" },
            url: "https://lunaris-beauty-glow.vercel.app/"
        },
        {
            id: 4,
            title: "Armonía Edu",
            category: "Educación",
            description: "Plataforma educativa con cursos online, evaluaciones y seguimiento estudiantil",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "LMS", "Video"],
            metrics: { tipo: "Plataforma LMS", cursos: "100+ cursos", completación: "92% promedio" },
            url: "https://armonia-edu-web.vercel.app/"
        },
        {
            id: 5,
            title: "Sabores del Alma",
            category: "Gastronomía",
            description: "Restaurante gourmet con menú digital, reservas y delivery premium",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["WordPress", "WooCommerce", "Delivery"],
            metrics: { tipo: "Sitio + delivery", menú: "Digital interactivo", calificación: "4.9 / 5" },
            url: "https://sabores-del-alma-web.vercel.app/"
        },
        {
            id: 6,
            title: "Enigma Vape Luxe",
            category: "E-commerce",
            description: "Tienda premium con catálogo exclusivo y sistema de membresías",
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Shopify", "Payment", "Inventory"],
            metrics: { tipo: "Tienda online", productos: "200+ productos", pagos: "Multi-método" },
            url: "https://enigma-vape-luxe.vercel.app/"
        },
        {
            id: 7,
            title: "VetNova Happy Paws",
            category: "Salud",
            description: "Clínica veterinaria moderna con sistema de citas y gestión de mascotas",
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Vue.js", "PHP", "MySQL"],
            metrics: { tipo: "Sitio + citas", mascotas: "Registro digital", calificación: "4.8 / 5" },
            url: "https://vetnova-happy-paws.vercel.app/"
        },
        {
            id: 8,
            title: "IronCore Power Pulse",
            category: "Fitness",
            description: "Gimnasio de alta intensidad con planes personalizados y tracking de progreso",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Firebase", "Wearables"],
            metrics: { tipo: "App + membresías", tracking: "Tiempo real", entrega: "5 semanas" },
            url: "https://ironcore-power-pulse.vercel.app/"
        },
        {
            id: 9,
            title: "Stay Scribe Genius",
            category: "Empresarial",
            description: "Sistema de gestión hotelera con reservas inteligentes y experiencia personalizada",
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Booking", "CRM"],
            metrics: { tipo: "Sistema hotelero", ocupación: "95% promedio", calificación: "4.8 / 5" },
            url: "https://stay-scribe-genius.vercel.app/"
        }
    ];

    const filters = ['Todos', 'Salud', 'Empresarial', 'Educación', 'E-commerce', 'Belleza', 'Gastronomía', 'Fitness'];

    const filteredProjects = activeFilter === 'Todos'
        ? allProjects.slice(0, 6)
        : allProjects.filter(p => p.category === activeFilter).slice(0, 6);

    return (
        <section id="portfolio-showcase" ref={sectionRef} className="relative py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
            {/* Efectos de fondo modernos */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #25a86b 1px, transparent 0)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#25a86b]/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#25a86b]/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "4s"}}></div>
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
                {/* Header */}
                <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        <span className="text-[#25a86b]">Proyectos que</span>
                        <br />
                        <span className="text-white">Transforman Negocios</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Cada proyecto es una historia de éxito. Descubre cómo hemos ayudado a empresas como la tuya a alcanzar sus objetivos digitales.
                    </p>
                </div>

                {/* Filtros por categoría */}
                <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '200ms'}}>
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                activeFilter === filter
                                    ? 'bg-[#25a86b] text-white border-[#25a86b] shadow-lg shadow-[#25a86b]/30'
                                    : 'bg-gray-800/50 text-gray-300 border-gray-700/50 hover:border-[#25a86b]/50 hover:text-[#25a86b]'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Grid de proyectos */}
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '400ms'}}>
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-700/50 hover:border-[#25a86b]/30 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
                            onMouseEnter={() => setActiveProject(project.id)}
                            onMouseLeave={() => setActiveProject(null)}
                        >
                            {/* Imagen */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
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

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="px-2 py-1 bg-gray-700/50 text-[#25a86b] text-xs rounded-lg border border-gray-600/50">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Métricas */}
                                <div className="grid grid-cols-3 gap-2 text-center mb-4">
                                    {Object.entries(project.metrics).map(([key, value], i) => (
                                        <div key={i} className="bg-gray-700/30 rounded-lg p-2">
                                            <div className="text-sm font-bold text-[#25a86b]">{value}</div>
                                            <div className="text-xs text-gray-500 capitalize">{key}</div>
                                        </div>
                                    ))}
                                </div>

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

                            <div className={`absolute inset-0 bg-gradient-to-r from-[#25a86b]/10 via-transparent to-[#25a86b]/10 transition-opacity duration-300 pointer-events-none ${
                                activeProject === project.id ? 'opacity-100' : 'opacity-0'
                            }`}></div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '600ms'}}>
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
        </section>
    );
};

export default PortfolioShowcase;
