import React, { useEffect } from 'react';
import SobreNosotrosBanner from '../components/sections/SobreNosotrosBanner';
import MisionVision from '../components/sections/MisionVision';
import MarketingADN from '../components/sections/MarketingADN';
import MarketingADN2 from '../components/sections/MarketingADN2';
import NuestroProceso from '../components/sections/NuestroProceso';
import Testimonios from '../components/sections/Testimonios';
import TestimoniosCompactos from '../components/sections/TestimoniosCompactos';
import CTAContacto from '../components/sections/CTAContacto';

// Import analytics
import { initGA, trackPageView } from '../utils/analytics';

const NosotrosPage: React.FC = () => {
    // Initialize Google Analytics and scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);
        initGA();
        trackPageView('/nosotros', 'DogmaCode - Sobre Nosotros');
    }, []);

    return (
        <div className="min-h-screen bg-[#f2f2f2]">
            <SobreNosotrosBanner />
            <MisionVision />
            <MarketingADN />
            <MarketingADN2 />
            <NuestroProceso />
            <TestimoniosCompactos />
            <CTAContacto />
        </div>
    );
};

export default NosotrosPage;
