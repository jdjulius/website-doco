import type React from 'react';
import { useState } from 'react';

const NuestroProceso: React.FC = () => {
    const [selectedStep, setSelectedStep] = useState(0);

    const processSteps = [
        {
            id: 1,
            title: "Ideate",
            subtitle: "Conceptualización y Estrategia",
            description: "Comenzamos entendiendo tu visión y objetivos. Realizamos una investigación profunda de tu mercado, competencia y audiencia objetivo para crear una estrategia sólida que guíe todo el proyecto.",
            icon: "fi fi-ss-bulb",
            color: "bg-gray-100 text-gray-700"
        },
        {
            id: 2,
            title: "Design",
            subtitle: "Wireframes, Mockups y Prototipos",
            description: "Creamos wireframes detallados y prototipos interactivos. Diseñamos la experiencia de usuario (UX) y la interfaz (UI) enfocándonos en la usabilidad, accesibilidad y conversión.",
            icon: "fi fi-ss-palette",
            color: "bg-gray-100 text-gray-700"
        },
        {
            id: 3,
            title: "Develop",
            subtitle: "Construcción y Codificación",
            description: "Aquí es donde la magia sucede. Nuestros ingenieros de software altamente calificados construyen tu producto utilizando las tecnologías más avanzadas y las mejores prácticas de la industria. Adoptamos metodologías ágiles para garantizar un desarrollo eficiente, transparente y adaptable, entregando funcionalidades de alta calidad en cada iteración.",
            icon: "fi fi-ss-rocket",
            color: "bg-[#24bd89] text-white"
        },
        {
            id: 4,
            title: "Maintain",
            subtitle: "Soporte y Optimización Continua",
            description: "Proporcionamos mantenimiento continuo, actualizaciones de seguridad, optimización de rendimiento y soporte técnico para asegurar que tu sitio web funcione perfectamente a largo plazo.",
            icon: "fi fi-ss-settings",
            color: "bg-gray-100 text-gray-700"
        },
        {
            id: 5,
            title: "Scale",
            subtitle: "Crecimiento y Evolución",
            description: "Analizamos métricas de rendimiento y comportamiento del usuario para implementar mejoras continuas. Escalamos tu solución conforme crece tu negocio, añadiendo nuevas funcionalidades y optimizaciones.",
            icon: "fi fi-ss-arrow-up",
            color: "bg-gray-100 text-gray-700"
        }
    ];

    return (<section id="nuestro-proceso" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">            <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-gray-900">Nuestro Proceso de</span>
                <span className="block text-[#24bd89]">Trabajo</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Un enfoque estructurado y probado que garantiza resultados excepcionales en cada proyecto
            </p>
        </div><div className="grid lg:grid-cols-2 gap-8 items-stretch">
                {/* Lado izquierdo - Lista de pasos */}
                <div className="space-y-3">
                    {processSteps.map((step, index) => (
                        <div
                            key={step.id}
                            onClick={() => setSelectedStep(index)}
                            className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border-2 ${selectedStep === index
                                ? 'border-[#24bd89] bg-[#24bd89] text-white shadow-lg'
                                : 'border-gray-200 bg-white text-gray-700 hover:border-[#24bd89] hover:shadow-md'
                                }`}
                        >
                            <div className="flex items-center space-x-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedStep === index ? 'bg-white text-[#24bd89]' : 'bg-[#24bd89] text-white'
                                    }`}>
                                    <span className="text-sm font-bold">0{step.id}</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                                    <p className={`text-sm ${selectedStep === index ? 'text-green-100' : 'text-gray-500'
                                        }`}>
                                        {step.subtitle}
                                    </p>
                                </div>
                                <div className="flex items-center justify-center">
                                    <i className={`${step.icon} text-xl`}></i>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>                    {/* Lado derecho - Contenido dinámico */}
                <div className="h-full">
                    <div className="bg-[#2f3240] rounded-2xl p-8 text-white h-full flex flex-col justify-center">                        <div className="text-center mb-6">
                        <div className="mb-4">
                            <i className={`${processSteps[selectedStep].icon} text-5xl text-[#24bd89]`}></i>
                        </div>
                        <h3 className="text-2xl font-bold text-[#24bd89] mb-3">
                            {processSteps[selectedStep].title}
                        </h3>
                        <p className="text-lg text-gray-300 mb-6">
                            {processSteps[selectedStep].subtitle}
                        </p>
                    </div>

                        <div className="flex-1 flex items-center justify-center px-4">
                            <p className="text-gray-300 leading-relaxed text-lg text-center max-w-md mx-auto">
                                {processSteps[selectedStep].description}
                            </p>
                        </div>

                        {/* Indicadores de pasos */}
                        <div className="flex justify-center space-x-3 mt-8">
                            {processSteps.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedStep(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${selectedStep === index
                                        ? 'bg-[#24bd89] scale-125'
                                        : 'bg-gray-500 hover:bg-gray-400'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
    );
};

export default NuestroProceso;
