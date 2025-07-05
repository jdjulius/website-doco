import React from 'react';
import { Link } from 'react-router-dom';

const CTAContacto: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-[#25a86b] to-[#1a8a54]">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            ¿Listo para transformar tu negocio digital?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Únete a las empresas que ya confían en nosotros. Construyamos juntos 
            la presencia digital que tu negocio merece.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/contacto"
              className="inline-flex items-center px-8 py-4 bg-white text-[#25a86b] font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Comencemos tu proyecto
              <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            
            <div className="text-green-100 text-sm">
              <p>✓ Consulta gratuita</p>
              <p>✓ Propuesta personalizada</p>
            </div>
          </div>
          
      
        </div>
      </div>
    </section>
  );
};

export default CTAContacto;
