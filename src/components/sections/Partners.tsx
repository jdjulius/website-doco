import type React from 'react';

const Partners: React.FC = () => {
    const partners = [
        { name: "Microsoft", icon: "🪟" },
        { name: "Google", icon: "🌐" },
        { name: "Amazon", icon: "📦" },
        { name: "Meta", icon: "📘" },
        { name: "Apple", icon: "🍎" },
        { name: "Netflix", icon: "🎬" },
        { name: "Spotify", icon: "🎵" },
        { name: "Adobe", icon: "🎨" },
        { name: "Shopify", icon: "🛍️" },
        { name: "WordPress", icon: "📝" },
        { name: "Stripe", icon: "💳" },
        { name: "PayPal", icon: "💰" }
    ];

    // Duplicamos los partners para crear el efecto infinito
    const duplicatedPartners = [...partners, ...partners];

    return (
        <section className="py-16 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#2f3240] mb-4">
                        Partners Asociados
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Trabajamos con las mejores tecnologías y plataformas del mercado
                    </p>
                </div>

                {/* Carrusel de partners */}
                <div className="overflow-hidden">
                    <div className="flex animate-marquee space-x-16">
                        {duplicatedPartners.map((partner, index) => (
                            <div
                                key={`${partner.name}-${index}`}
                                className="flex flex-col items-center justify-center min-w-[120px] group"
                            >
                                <div className="w-16 h-16 flex items-center justify-center mb-2 grayscale group-hover:grayscale-0 transition-all duration-300">
                                    <span className="text-4xl opacity-60 group-hover:opacity-100 transition-opacity">
                                        {partner.icon}
                                    </span>
                                </div>
                                <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700 transition-colors">
                                    {partner.name}
                                </span>
                            </div>
                        ))}
                    </div>                </div>
            </div>
            {/* Transición de waves de blanco a negro */}
            <div className="relative -mb-8">
                <svg
                    className="w-full h-40"
                    preserveAspectRatio="none"
                    viewBox="0 0 1200 100"
                    xmlns="http://www.w3.org/2000/svg"
                >

                    <path
                        d="M0,60 C50,100 250,0 400,60 C550,120 650,40 800,60 C950,80 1050,20 1200,60 L1200,120 L0,120 Z"
                        fill="#2f3240"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Partners;
