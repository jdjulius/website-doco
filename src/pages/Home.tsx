import React, { useState } from 'react';

// Import components
import HeroSection from '../components/sections/HeroSection';
import SobreNosotros from '../components/sections/SobreNosotros';
import Beneficios from '../components/sections/Beneficios';
import NuestroProceso from '../components/sections/NuestroProceso';
import Partners from '../components/sections/Partners';
import Tecnologias from '../components/sections/Tecnologias';
import NuestroImpacto from '../components/sections/NuestroImpacto';
import Servicios from '../components/sections/Servicios';
import Planes from '../components/sections/Planes';
import Portafolio from '../components/sections/Portafolio';
import Contacto from '../components/sections/Contacto';

interface HomeProps {
    formData: {
        nombre: string;
        email: string;
        telefono: string;
        tipoPlan: string;
        mensaje: string;
    };
    isSubmitting: boolean;
    submitMessage: string;
    handlePlanSelection: (planName: string) => void;
    handleFormSubmit: (e: React.FormEvent) => void;
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

const Home: React.FC<HomeProps> = ({
    formData,
    isSubmitting,
    submitMessage,
    handlePlanSelection,
    handleFormSubmit,
    handleInputChange
}) => {
    return (
        <main>
            <HeroSection />
            <SobreNosotros />
            <Beneficios />
            <NuestroProceso />
            <Partners />
            <Tecnologias />
            <NuestroImpacto />
            <Servicios />
            <Planes handlePlanSelection={handlePlanSelection} />
            <Portafolio />
            <Contacto
                formData={formData}
                isSubmitting={isSubmitting}
                submitMessage={submitMessage}
                handleInputChange={handleInputChange}
                handleSubmit={handleFormSubmit}
            />
        </main>
    );
};

export default Home;
