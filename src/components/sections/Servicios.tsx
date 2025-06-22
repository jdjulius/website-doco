import type React from 'react';

const Servicios: React.FC = () => {
    const services = [
        {
            title: "Diseño Web",
            description: "Diseños modernos y atractivos que convierten visitantes en clientes",
            icon: "🎨"
        },
        {
            title: "Desarrollo Frontend",
            description: "Interfaces interactivas con las últimas tecnologías web",
            icon: "💻"
        },
        {
            title: "E-commerce",
            description: "Tiendas online completas con sistemas de pago integrados",
            icon: "🛒"
        },
        {
            title: "SEO Optimización",
            description: "Optimización para motores de búsqueda y mayor visibilidad",
            icon: "📈"
        },
        {
            title: "Hosting & Dominio",
            description: "Hosting confiable y gestión completa de dominios",
            icon: "🌐"
        },
        {
            title: "Mantenimiento",
            description: "Soporte técnico continuo y actualizaciones regulares",
            icon: "🔧"
        }
    ];

    return (
        <section id="servicios" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#2f3240] mb-4">Nuestros Servicios</h2>
                    <p className="text-xl text-[#2f3240] max-w-3xl mx-auto">
                        Ofrecemos una gama completa de servicios digitales para hacer crecer tu presencia online
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div key={service.title} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                            <div className="text-4xl mb-4">{service.icon}</div>
                            <h3 className="text-xl font-semibold mb-3 text-[#2f3240]">{service.title}</h3>
                            <p className="text-[#2f3240]">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Servicios;
