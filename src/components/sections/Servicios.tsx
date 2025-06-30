import type React from 'react';

const Servicios: React.FC = () => {
    const services = [
        {
            title: "Diseño Web",
            description: "Diseños modernos y atractivos que convierten visitantes en clientes",
            icon: "fi fi-ss-palette"
        },
        {
            title: "Desarrollo Frontend",
            description: "Interfaces interactivas con las últimas tecnologías web",
            icon: "fi fi-ss-laptop"
        },
        {
            title: "E-commerce",
            description: "Tiendas online completas con sistemas de pago integrados",
            icon: "fi fi-ss-shopping-cart"
        },
        {
            title: "SEO Optimización",
            description: "Optimización para motores de búsqueda y mayor visibilidad",
            icon: "fi fi-ss-search"
        },
        {
            title: "Hosting & Dominio",
            description: "Hosting confiable y gestión completa de dominios",
            icon: "fi fi-ss-globe"
        },
        {
            title: "Mantenimiento",
            description: "Soporte técnico continuo y actualizaciones regulares",
            icon: "fi fi-ss-settings"
        }
    ];

    return (
        <section id="servicios" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">                <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="text-gray-900">Nuestros</span>
                    <span className="block text-[#24bd89]">Servicios</span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Ofrecemos una gama completa de servicios digitales para hacer crecer tu presencia online
                </p>
            </div>            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 justify-items-center">
                    {services.map((service) => (<div key={service.title} className="bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow max-w-sm w-full">
                        <div className="mb-3 sm:mb-4 text-center">
                            <i className={`${service.icon} text-2xl sm:text-3xl lg:text-4xl text-[#24bd89]`}></i>
                        </div>
                        <h3 className="text-sm sm:text-lg lg:text-xl font-semibold mb-2 sm:mb-3 text-[#2f3240] text-center">{service.title}</h3>
                        <p className="text-xs sm:text-sm lg:text-base text-[#2f3240] text-center">{service.description}</p>
                    </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Servicios;
