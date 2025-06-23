import type React from 'react';
import { useState } from 'react';

const Tecnologias: React.FC = () => {
    const technologies = [
        { name: "React", icon: "fi fi-ss-globe" },
        { name: "WordPress", icon: "fi fi-ss-document" },
        { name: "Figma", icon: "fi fi-ss-palette" },
        { name: "Next.js", icon: "fi fi-ss-rocket" },
        { name: "Tailwind", icon: "fi fi-ss-brush" },
        { name: "Shopify", icon: "fi fi-ss-shopping-cart" },
        { name: "JavaScript", icon: "fi fi-ss-settings" },
        { name: "CSS", icon: "fi fi-ss-brush" },
        { name: "HTML", icon: "fi fi-ss-document" },
        { name: "Node.js", icon: "fi fi-ss-globe" }

    ];

    return (
        <section id="tecnologias" className="pt-0 pb-5 bg-[#2f3240] -mt-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 pt-12">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tecnologías que manejamos</h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Somos un equipo apasionado de diseñadores y desarrolladores web comprometidos
                        con crear soluciones digitales excepcionales.
                    </p>
                </div>                <div className="grid grid-cols-3 md:grid-cols-5 gap-6 md:gap-8 mb-12 max-w-6xl mx-auto">
                    {technologies.map((tech) => (
                        <div key={tech.name} className="flex flex-col items-center text-center">
                            <div className="mb-3 md:mb-4">
                                <i className={`${tech.icon} text-2xl md:text-4xl text-[#24bd89]`}></i>
                            </div>
                            <span className="text-sm md:text-lg font-semibold text-white">{tech.name}</span>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="text-center">
                    <a
                        href="#contacto"
                        className="bg-[#24bd89] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#1fa876] hover:shadow-xl transition-all inline-block"
                    >
                        Obtener Cotización Gratuita
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Tecnologias;
