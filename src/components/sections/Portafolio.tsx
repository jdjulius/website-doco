import { useState, useEffect, useRef } from 'react';
import React from 'react';
import { trackSectionView, trackPortfolioView } from '../../utils/analytics';
import { useNavigate } from 'react-router-dom';

interface Project {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    tags: string[];
    metrics: Record<string, string>;
    url?: string;
}

const Portafolio: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeProject, setActiveProject] = useState<number | null>(null);
    const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
    const [selectedProjectImage, setSelectedProjectImage] = useState<string>('');
    const [imageZoom, setImageZoom] = useState(0.6);
    const sectionRef = useRef<HTMLElement>(null);
    const imageContainerRef = useRef<HTMLDivElement>(null);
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
                threshold: 0.05,
                rootMargin: '0px 0px 200px 0px'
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

    const handleProjectClick = (projectTitle: string, projectUrl?: string) => {
        console.log('Botón clickeado:', projectTitle); // Para debug
        trackPortfolioView(projectTitle);

        // Si el proyecto tiene URL específica, usarla; si no, usar la URL por defecto
        const url = projectUrl || 'https://vitalis-clinic-health-hub.lovable.app';
        window.open(url, '_blank');
    };

    const closeImageViewer = () => {
        setIsImageViewerOpen(false);
        setSelectedProjectImage('');
        setImageZoom(0.6);
    };

    const handleZoomIn = () => {
        setImageZoom(prev => Math.min(prev + 0.1, 3));
    };

    const handleZoomOut = () => {
        setImageZoom(prev => Math.max(prev - 0.1, 0.1));
    };

    const handleResetZoom = () => {
        setImageZoom(0.6);
    };

    const handleClick = (page: string) => {
        navigate(page);
    };

    const projects: Project[] = [
        {
            id: 1,
            title: "Qualyzer Elevate QA",
            category: "Testing & QA",
            description: "Plataforma avanzada de testing y aseguramiento de calidad con herramientas automatizadas",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "TypeScript", "Testing"],
            metrics: {
                tipo: "App web",
                entrega: "4 semanas",
                estado: "En producción"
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
                tipo: "Dashboard",
                entrega: "3 semanas",
                estado: "En producción"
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
                tipo: "Sistema médico",
                citas: "Online 24/7",
                calificación: "4.9 / 5"
            },
            url: "https://vitalis-clinic-health-hub.vercel.app/"
        },
        {
            id: 4,
            title: "VetNova Happy Paws",
            category: "Veterinaria",
            description: "Clínica veterinaria moderna con sistema de citas y gestión de mascotas",
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Vue.js", "PHP", "MySQL"],
            metrics: {
                tipo: "Sitio + citas",
                mascotas: "Registro digital",
                calificación: "4.8 / 5"
            },
            url: "https://vetnova-happy-paws.vercel.app/"
        },
        {
            id: 5,
            title: "Lunaris Beauty Glow",
            category: "Belleza",
            description: "Spa y centro de belleza con reservas online y catálogo de tratamientos",
            image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Next.js", "Tailwind", "Booking"],
            metrics: {
                tipo: "Sitio + reservas",
                pagos: "Integrados",
                entrega: "3 semanas"
            },
            url: "https://lunaris-beauty-glow.vercel.app/"
        },
        {
            id: 6,
            title: "Nova ERP Solutions",
            category: "Empresarial",
            description: "Sistema ERP empresarial para gestión integral de recursos y procesos",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "PostgreSQL", "Docker"],
            metrics: {
                tipo: "ERP a medida",
                módulos: "8 módulos",
                usuarios: "Multi-usuario"
            },
            url: "https://nova-erp-solutions-web.vercel.app/"
        },
        {
            id: 7,
            title: "Armonía Edu",
            category: "Educación",
            description: "Plataforma educativa con cursos online, evaluaciones y seguimiento estudiantil",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "LMS", "Video"],
            metrics: {
                tipo: "Plataforma LMS",
                cursos: "100+ cursos",
                completación: "92% promedio"
            },
            url: "https://armonia-edu-web.vercel.app/"
        },
        {
            id: 8,
            title: "EduEscena Teatro",
            category: "Arte & Cultura",
            description: "Escuela de teatro educativo con clases virtuales y presenciales",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Vue.js", "Streaming", "Calendar"],
            metrics: {
                tipo: "Sitio + streaming",
                clases: "50+ clases",
                modalidad: "Virtual y presencial"
            },
            url: "https://eduescena-teatro-educativo.vercel.app/"
        },
        {
            id: 9,
            title: "IronCore Power Pulse",
            category: "Fitness",
            description: "Gimnasio de alta intensidad con planes personalizados y tracking de progreso",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Firebase", "Wearables"],
            metrics: {
                tipo: "App + membresías",
                tracking: "Progreso en tiempo real",
                entrega: "5 semanas"
            },
            url: "https://ironcore-power-pulse.vercel.app/"
        },
        {
            id: 10,
            title: "ForgeBox Strength Hub",
            category: "CrossFit",
            description: "Box de CrossFit con programación WOD y comunidad de atletas",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Community", "Training"],
            metrics: {
                tipo: "Sitio + comunidad",
                wods: "500+ WODs",
                entrega: "4 semanas"
            },
            url: "https://forgebox-strength-hub.vercel.app/"
        },
        {
            id: 11,
            title: "Sabores del Alma",
            category: "Gastronomía",
            description: "Restaurante gourmet con menú digital, reservas y delivery premium",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["WordPress", "WooCommerce", "Delivery"],
            metrics: {
                tipo: "Sitio + delivery",
                menú: "Digital interactivo",
                calificación: "4.9 / 5"
            },
            url: "https://sabores-del-alma-web.vercel.app/"
        },
        {
            id: 12,
            title: "Enigma Vape Luxe",
            category: "E-commerce",
            description: "Tienda premium de vapeo con catálogo exclusivo y sistema de membresías",
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Shopify", "Payment", "Inventory"],
            metrics: {
                tipo: "Tienda online",
                productos: "200+ productos",
                pagos: "Multi-método"
            },
            url: "https://enigma-vape-luxe.vercel.app/"
        },
        {
            id: 13,
            title: "Obsidian Ink Studio",
            category: "Arte & Diseño",
            description: "Estudio de tatuajes profesional con galería de trabajos y sistema de citas",
            image: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["Next.js", "Gallery", "Booking"],
            metrics: {
                tipo: "Sitio + galería",
                portafolio: "500+ trabajos",
                citas: "Reservas online"
            },
            url: "https://obsidian-ink-studio.vercel.app/"
        },
        {
            id: 14,
            title: "Stay Scribe Genius",
            category: "Hospitalidad",
            description: "Sistema de gestión hotelera con reservas inteligentes y experiencia personalizada",
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Booking", "CRM"],
            metrics: {
                tipo: "Sistema hotelero",
                ocupación: "95% promedio",
                calificación: "4.8 / 5"
            },
            url: "https://stay-scribe-genius.vercel.app/"
        }
    ];

    return (
        <section ref={sectionRef} id="portafolio" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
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
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className="group relative bg-white backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-200 hover:border-[#25a86b]/50 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-xl"
                            onMouseEnter={() => setActiveProject(project.id)}
                            onMouseLeave={() => setActiveProject(null)}
                        >
                            {/* Imagen del proyecto */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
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
                                    className="w-full bg-gradient-to-r from-[#25a86b]/10 to-[#25a86b]/5 hover:from-[#25a86b]/20 hover:to-[#25a86b]/10 text-[#25a86b] font-medium py-2 px-4 rounded-lg transition-all duration-300 border border-[#25a86b]/30 hover:border-[#25a86b]/50 relative z-10 cursor-pointer"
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
                            <div className={`absolute inset-0 bg-gradient-to-r from-[#25a86b]/5 via-transparent to-[#25a86b]/5 transition-opacity duration-300 pointer-events-none ${activeProject === project.id ? 'opacity-100' : 'opacity-0'
                                }`}></div>
                        </div>
                    ))}
                </div>

                {/* Modal del visualizador de imágenes */}
                {isImageViewerOpen && (
                    <div
                        className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
                        onClick={closeImageViewer}
                    >
                        {/* Controles de zoom */}
                        <div className="absolute top-4 left-4 z-60 flex gap-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleZoomIn();
                                }}
                                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
                                title="Zoom In"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleZoomOut();
                                }}
                                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
                                title="Zoom Out"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                                </svg>
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleResetZoom();
                                }}
                                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300 text-xs px-3"
                                title="Reset Zoom"
                            >
                                {Math.round(imageZoom * 100)}%
                            </button>
                        </div>

                        {/* Botón de cerrar */}
                        <button
                            onClick={closeImageViewer}
                            className="absolute top-4 right-4 z-60 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
                            title="Cerrar"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Container con scroll para la imagen */}
                        <div
                            ref={imageContainerRef}
                            className="w-full h-full overflow-auto p-4 pt-16 flex justify-center items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedProjectImage}
                                alt="Vista completa del proyecto"
                                className="rounded-lg shadow-2xl transition-transform duration-300 cursor-move"
                                style={{
                                    transform: `scale(${imageZoom})`,
                                    minWidth: imageZoom > 0.6 ? '50vw' : 'auto',
                                    minHeight: imageZoom > 0.6 ? '50vh' : 'auto',
                                    maxWidth: 'none',
                                    maxHeight: 'none',
                                    transformOrigin: 'center center'
                                }}
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>

                        {/* Instrucciones */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/70 text-sm text-center">
                            <p>Usa los botones de zoom para acercar • Arrastra para desplazar</p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Portafolio;
