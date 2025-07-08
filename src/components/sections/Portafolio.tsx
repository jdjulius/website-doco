import { useState, useEffect, useRef } from 'react';
import React from 'react';
import { trackSectionView, trackPortfolioView } from '../../utils/analytics';
import { useNavigate } from 'react-router-dom';


const Portafolio: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeProject, setActiveProject] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('portafolio');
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

    const handleProjectClick = (projectTitle: string) => {
        trackPortfolioView(projectTitle);
    };

    const handleClick = (page: string) => {
        navigate(page);
    };

    const projects = [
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
        },
        {
            id: 4,
            title: "Estudio de Arquitectura",
            category: "Profesional",
            description: "Portafolio digital con galería interactiva y formularios de contacto",
            image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Next.js", "TypeScript", "Tailwind"],
            metrics: {
                leads: "+220%",
                visibility: "+160%",
                engagement: "8.5/10"
            }
        },
        {
            id: 5,
            title: "Gimnasio Fitness",
            category: "Deportes",
            description: "Plataforma de membresías con clases virtuales y seguimiento de progreso",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Firebase", "Stripe"],
            metrics: {
                members: "+190%",
                retention: "+95%",
                revenue: "+280%"
            }
        },
        {
            id: 6,
            title: "Agencia de Viajes",
            category: "Turismo",
            description: "Plataforma de reservas con tours virtuales y pagos seguros",
            image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Vue.js", "Laravel", "PayPal"],
            metrics: {
                bookings: "+240%",
                customers: "+170%",
                satisfaction: "4.8/5"
            }
        }
    ];

    return (
        <section ref={sectionRef} id="portafolio" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-gray-900">Proyectos</span>
                        <span className="block text-[#25a86b]">Creados</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Algunos de nuestros trabajos más recientes que demuestran nuestra calidad y creatividad
                    </p>
                    <div className="w-24 h-1 bg-[#25a86b] mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Proyectos con diseño del PortfolioShowcase adaptado a colores claros */}
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '400ms'}}>
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className="group relative bg-white backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-200 hover:border-[#25a86b]/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-xl"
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
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                
                                {/* Badge de categoría */}
                                <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-[#25a86b] to-[#1a8a54] rounded-full text-white text-xs font-medium">
                                    {project.category}
                                </div>
                            </div>

                            {/* Contenido */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#25a86b] transition-colors duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tags tecnológicos */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span
                                            key={tagIndex}
                                            className="px-2 py-1 bg-gray-100 text-[#25a86b] text-xs rounded-lg border border-gray-200 hover:bg-[#25a86b]/10 transition-colors duration-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Métricas de éxito */}
                                <div className="grid grid-cols-3 gap-2 text-center mb-4">
                                    {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                                        <div key={metricIndex} className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                                            <div className="text-sm font-bold text-[#25a86b]">{value}</div>
                                            <div className="text-xs text-gray-500 capitalize">{key}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Botón de ver proyecto */}
                                <button
                                    className="w-full bg-gradient-to-r from-[#25a86b]/10 to-[#25a86b]/5 hover:from-[#25a86b]/20 hover:to-[#25a86b]/10 text-[#25a86b] font-medium py-2 px-4 rounded-lg transition-all duration-300 border border-[#25a86b]/30 hover:border-[#25a86b]/50"
                                    onClick={() => handleProjectClick(project.title)}
                                >
                                    Ver Proyecto →
                                </button>
                            </div>

                            {/* Efecto de brillo animado */}
                            <div className={`absolute inset-0 bg-gradient-to-r from-[#25a86b]/5 via-transparent to-[#25a86b]/5 transition-opacity duration-300 ${
                                activeProject === project.id ? 'opacity-100' : 'opacity-0'
                            }`}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portafolio;
