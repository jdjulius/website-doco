import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import components
import HeroSection from '../components/sections/HeroSection';
import WhyWorkingWithUs from '../components/sections/WhyWorkingWithUs';
import Planes from '../components/sections/Planes';
import PortfolioShowcase from '../components/sections/PortfolioShowcase';

interface HomeProps {
    handlePlanSelection: (planName: string) => void;
}

const HomeCTA: React.FC = () => {
    const navigate = useNavigate();
    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold text-[#2f3240] mb-4">
                    ¿Tienes un proyecto en mente?
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                    Hablemos. La primera conversación no tiene costo ni compromiso.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => navigate('/contacto')}
                        className="bg-[#25a86b] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#1a8a54] hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    >
                        Iniciar mi proyecto
                    </button>
                    <a
                        href="https://wa.me/50247507745"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-2 border-[#25a86b] text-[#25a86b] px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#25a86b] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                    >
                        <i className="fi fi-brands-whatsapp"></i>
                        Consulta por WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
};

const Home: React.FC<HomeProps> = ({ handlePlanSelection }) => {
    return (
        <main>
            <HeroSection />
            <WhyWorkingWithUs />
            <Planes handlePlanSelection={handlePlanSelection} />
            <PortfolioShowcase />
            <HomeCTA />
        </main>
    );
};

export default Home;
