import type React from 'react';

const PorQueTrabajarConNosotros: React.FC = () => {
    const features = [
        {
            title: "Diseño UI/UX Centrado",
            description: "Interfaces intuitivas y experiencias de usuario excepcionales",
            icon: "🎨"
        },
        {
            title: "Soluciones E-Commerce",
            description: "Tiendas online optimizadas para conversión y ventas",
            icon: "🛒"
        },
        {
            title: "Diseño Responsive",
            description: "Perfecta adaptación a móviles, tablets y desktop",
            icon: "📱"
        },
        {
            title: "Optimización SEO",
            description: "Posicionamiento web para mayor visibilidad online",
            icon: "📈"
        },
        {
            title: "Tecnologías Modernas",
            description: "Desarrollo con las últimas tecnologías y frameworks",
            icon: "⚡"
        },
        {
            title: "Soluciones Personalizadas",
            description: "Cada proyecto adaptado a tus necesidades específicas",
            icon: "🔧"
        },
        {
            title: "Comunicación Transparente",
            description: "Mantenemos informado sobre cada etapa del proyecto",
            icon: "💬"
        },
        {
            title: "Carritos de Compra",
            description: "Sistemas de venta online robustos y seguros",
            icon: "💳"
        },
        {
            title: "Cumplimiento de Plazos",
            description: "Entregamos tu proyecto en tiempo y forma acordados",
            icon: "⏰"
        }
    ]; return (
        <section id="por-que-nosotros" className="py-20 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        ¿Por qué trabajar
                        <span className="block text-[#24bd89]">con nosotros?</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Ofrecemos soluciones web completas con la experiencia y dedicación que tu negocio necesita
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {features.map((feature) => (
                        <div key={feature.title} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-[#24bd89] rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-white text-2xl">{feature.icon}</span>
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-300">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PorQueTrabajarConNosotros;
