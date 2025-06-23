import type React from 'react';

const PorQueTrabajarConNosotros: React.FC = () => {
    const features = [
        {
            title: "Experiencia Comprobada",
            description: "Más de 5 años creando soluciones web exitosas para empresas",
            icon: "fi fi-ss-trophy"
        },
        {
            title: "Soporte 24/7",
            description: "Estamos disponibles cuando nos necesites, sin excepciones",
            icon: "fi fi-ss-headset"
        },
        {
            title: "Garantía de Calidad",
            description: "Respaldamos nuestro trabajo con garantías de satisfacción",
            icon: "fi fi-ss-shield"
        },
        {
            title: "Precios Competitivos",
            description: "La mejor relación calidad-precio del mercado mexicano",
            icon: "fi fi-ss-dollar"
        },
        {
            title: "Entrega Puntual",
            description: "Cumplimos los plazos acordados sin excepciones",
            icon: "fi fi-ss-clock"
        },
        {
            title: "Comunicación Clara",
            description: "Te mantenemos informado en cada etapa del proceso",
            icon: "fi fi-ss-comment"
        },
        {
            title: "Equipo Especializado",
            description: "Desarrolladores y diseñadores expertos en tu industria",
            icon: "fi fi-ss-users"
        },
        {
            title: "Escalabilidad Garantizada",
            description: "Soluciones que crecen junto con tu negocio",
            icon: "fi fi-ss-arrow-up"
        },
        {
            title: "Metodología Ágil",
            description: "Desarrollo iterativo con entregas frecuentes y feedback continuo",
            icon: "fi fi-ss-refresh"
        }
    ]; return (
        <section id="por-que-nosotros" className="py-20 bg-[#2f3240]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">                <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    ¿Por qué elegir
                    <span className="block text-[#24bd89]">Qualyzer?</span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    Más que un proveedor, somos tu socio estratégico en el crecimiento digital de tu empresa
                </p>
            </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {features.map((feature) => (
                        <div key={feature.title} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-center mx-auto mb-4">
                                <i className={`${feature.icon} text-4xl text-[#24bd89]`}></i>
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
