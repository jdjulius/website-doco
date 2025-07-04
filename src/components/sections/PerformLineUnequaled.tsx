import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const PerformLineUnequaled: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [expandedFeature, setExpandedFeature] = useState<number | null>(4); // Personalized Compliance abierto por defecto
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('performline_unequaled');
                }
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const features = [
        {
            id: 0,
            title: "Omni-Channel Coverage",
            icon: "🌐",
            description: "Comprehensive monitoring across all digital channels including web, social media, email campaigns, and partner networks for complete visibility."
        },
        {
            id: 1,
            title: "AI-Powered with a Human Touch",
            icon: "🤖",
            description: "Advanced artificial intelligence algorithms combined with expert human oversight to ensure accurate detection and minimize false positives."
        },
        {
            id: 2,
            title: "Rulebooks for Enterprise Compliance Programs",
            icon: "📚",
            description: "Customizable compliance rulebooks tailored to your industry regulations and business requirements for seamless integration."
        },
        {
            id: 3,
            title: "Compliance Insights with Business Intelligence",
            icon: "📈",
            description: "Deep analytics and reporting capabilities that transform compliance data into actionable business intelligence and strategic insights."
        },
        {
            id: 4,
            title: "Personalized Compliance Review Services",
            icon: "👥",
            description: "DogmaCode's Pro Services offering provides a seamless solution for managing compliance for clients who need extra bandwidth. Our team of expert QA analysts will review every observation and deliver only curated and actionable alerts to your workflow based on the parameters you set. This saves time on the detail-oriented process of remediating issues with partners or vendors and ensures they are completed or escalated effectively.",
            isExpanded: true
        }
    ];

    const toggleFeature = (index: number) => {
        setExpandedFeature(expandedFeature === index ? null : index);
    };

    // Datos del dashboard simulado
    const dashboardData = {
        totalAlerts: 94,
        trafficSources: [
            { name: "Nerdwallet", count: 4, color: "#ef4444" },
            { name: "Outdated_API", count: 2, color: "#f97316" },
            { name: "Facebook_PV31", count: 4, color: "#3b82f6" },
            { name: "payday_loans", count: 2, color: "#eab308" },
            { name: "Banner_collections", count: 2, color: "#10b981" }
        ],
        ruleCategories: [
            { name: "Banned", count: "54/45", color: "#ef4444" },
            { name: "Conditional Banned", count: "10/45", color: "#f97316" },
            { name: "Spotlight", count: "22/45", color: "#3b82f6" },
            { name: "Conditional Required", count: "42/45", color: "#eab308" },
            { name: "Required", count: "54/45", color: "#10b981" }
        ]
    };

    return (
        <section id="performline-unequaled" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#f0fdf4] via-[#dcfce7] to-[#f0fdf4] overflow-hidden">
            {/* Bordes laterales decorativos */}
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-[#059669]/50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[#059669]/50 to-transparent"></div>
            
            {/* Bordes laterales más anchos con gradiente */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#059669]/5 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#059669]/5 to-transparent pointer-events-none"></div>
            
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Partículas sutiles */}
                <div className="absolute inset-0 opacity-10">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-[#059669] rounded-full animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${2 + Math.random() * 2}s`
                            }}
                        ></div>
                    ))}
                </div>
                
                {/* Gradientes sutiles */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#059669]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#10b981]/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                {/* Contenedor interno con bordes adicionales */}
                <div className="relative">
                    {/* Bordes internos sutiles */}
                    <div className="absolute inset-y-0 -left-4 w-px bg-gradient-to-b from-transparent via-[#059669]/20 to-transparent"></div>
                    <div className="absolute inset-y-0 -right-4 w-px bg-gradient-to-b from-transparent via-[#059669]/20 to-transparent"></div>
                {/* Header principal */}
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                        <span className="text-[#059669]">What Makes DogmaCode</span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#059669] to-[#10b981]">
                            Unequaled?
                        </span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Columna izquierda - Dashboard */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '300ms'}}>
                        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200 overflow-hidden">
                            {/* Header del dashboard */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center space-x-3">
                                    <div className="text-2xl font-bold text-[#059669]">dogmacode</div>
                                    <div className="w-0 h-0 border-l-[12px] border-l-[#10b981] border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"></div>
                                </div>
                                <div className="text-sm text-gray-500">
                                    Company: <span className="font-medium">Radar Inc.</span> Brand: <span className="font-medium">Campaign_1</span>
                                </div>
                            </div>

                            {/* Navegación del dashboard */}
                            <div className="flex space-x-1 mb-8 text-sm">
                                <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2">
                                    <span className="w-2 h-2 bg-[#10b981] rounded-full"></span>
                                    <span className="text-gray-600">Workflow</span>
                                    <span className="text-gray-400">Pro Privacy</span>
                                </div>
                                <div className="flex items-center space-x-2 px-3 py-2">
                                    <span className="text-gray-400">TOTAL ALERTS</span>
                                    <span className="text-gray-600 font-medium">▼</span>
                                </div>
                            </div>

                            {/* Chart principal */}
                            <div className="relative mb-8">
                                <div className="flex items-center justify-center">
                                    {/* Donut chart simulado */}
                                    <div className="relative w-48 h-48">
                                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                                            {/* Background circle */}
                                            <circle cx="100" cy="100" r="80" fill="none" stroke="#f3f4f6" strokeWidth="16"/>
                                            
                                            {/* Blue segment (largest) */}
                                            <circle 
                                                cx="100" cy="100" r="80" fill="none" 
                                                stroke="#10b981" strokeWidth="16"
                                                strokeDasharray="125 377"
                                                strokeDashoffset="0"
                                                className="transition-all duration-1000"
                                            />
                                            
                                            {/* Green segment */}
                                            <circle 
                                                cx="100" cy="100" r="80" fill="none" 
                                                stroke="#059669" strokeWidth="16"
                                                strokeDasharray="94 377"
                                                strokeDashoffset="-125"
                                                className="transition-all duration-1000"
                                            />
                                            
                                            {/* Light green segment */}
                                            <circle 
                                                cx="100" cy="100" r="80" fill="none" 
                                                stroke="#34d399" strokeWidth="16"
                                                strokeDasharray="63 377"
                                                strokeDashoffset="-219"
                                                className="transition-all duration-1000"
                                            />
                                        </svg>
                                        
                                        {/* Center text */}
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <div className="text-4xl font-bold text-[#059669]">{dashboardData.totalAlerts}</div>
                                            <div className="text-sm text-gray-500">Total Alerts</div>
                                            <div className="text-xs text-gray-400 mt-1">Traffic Sources</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Traffic Sources */}
                            <div className="mb-8">
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    {dashboardData.trafficSources.map((source, index) => (
                                        <div key={source.name} className="flex items-center space-x-2">
                                            <div className={`w-3 h-3 rounded-full`} style={{backgroundColor: source.color}}></div>
                                            <span className="text-gray-600 truncate">{source.name}</span>
                                            <span className="text-gray-800 font-medium ml-auto">{source.count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Rules section */}
                            <div className="border-t pt-6">
                                <div className="text-sm font-medium text-gray-700 mb-4">Rules</div>
                                <div className="space-y-2">
                                    {dashboardData.ruleCategories.map((rule, index) => (
                                        <div key={rule.name} className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className={`w-3 h-3 rounded-full`} style={{backgroundColor: rule.color}}></div>
                                                <span className="text-sm text-gray-600">{rule.name}</span>
                                            </div>
                                            <span className="text-sm font-medium text-gray-800">{rule.count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Columna derecha - Features expandibles */}
                    <div className={`space-y-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '600ms'}}>
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                className={`
                                    bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden
                                    transition-all duration-500 cursor-pointer
                                    ${expandedFeature === index ? 'shadow-xl border-[#059669]/30' : 'hover:shadow-xl hover:border-gray-300'}
                                `}
                            >
                                {/* Header del feature */}
                                <div 
                                    className="flex items-center justify-between p-6 hover:bg-gray-50 transition-colors duration-300"
                                    onClick={() => toggleFeature(index)}
                                >
                                    <div className="flex items-center space-x-4">
                                        <div                                        className={`
                                            w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                                            ${expandedFeature === index 
                                                ? 'bg-[#059669] text-white scale-110' 
                                                : 'bg-gray-100 text-gray-600 group-hover:bg-[#059669] group-hover:text-white'
                                            }
                                        `}>
                                            <span className="text-xl">{feature.icon}</span>
                                        </div>
                                        <h3 className={`
                                            text-lg font-bold transition-colors duration-300
                                            ${expandedFeature === index ? 'text-[#059669]' : 'text-gray-800'}
                                        `}>
                                            {feature.title}
                                        </h3>
                                    </div>
                                    <div className={`
                                        transform transition-transform duration-300
                                        ${expandedFeature === index ? 'rotate-180' : 'rotate-0'}
                                    `}>
                                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Contenido expandible */}
                                <div className={`
                                    overflow-hidden transition-all duration-500 ease-in-out
                                    ${expandedFeature === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                                `}>
                                    <div className="px-6 pb-6">
                                        <div className="border-t border-gray-100 pt-4">
                                            <p className="text-gray-600 leading-relaxed">
                                                {feature.description}
                                            </p>
                                            {feature.id === 4 && expandedFeature === 4 && (
                                                <div className="mt-4 p-4 bg-[#059669]/5 rounded-xl border border-[#059669]/10">
                                                    <div className="flex items-center space-x-2 text-[#059669] font-medium text-sm">
                                                        <span>🌟</span>
                                                        <span>Pro Services</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Métricas de efectividad */}
                <div className={`mt-20 grid grid-cols-1 md:grid-cols-4 gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    {[
                        { metric: "94%", label: "Alert Accuracy", description: "Precise detection rate" },
                        { metric: "5+", label: "Channel Coverage", description: "Omni-channel monitoring" },
                        { metric: "24/7", label: "Real-time Monitoring", description: "Continuous oversight" },
                        { metric: "100+", label: "Custom Rules", description: "Flexible compliance" }
                    ].map((stat, index) => (
                        <div 
                            key={stat.label}
                            className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl hover:border-[#059669]/30 transition-all duration-300 group"
                        >
                            <div className="text-3xl font-bold text-[#059669] mb-2 group-hover:scale-110 transition-transform duration-300">
                                {stat.metric}
                            </div>
                            <div className="text-lg font-semibold text-gray-800 mb-1">
                                {stat.label}
                            </div>
                            <div className="text-sm text-gray-500">
                                {stat.description}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to action final */}
                <div className={`text-center mt-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1500ms'}}>
                    <div className="inline-block bg-gradient-to-r from-[#059669]/10 to-[#10b981]/10 rounded-2xl p-8 border border-[#059669]/20">
                        <h3 className="text-3xl font-bold text-[#059669] mb-4">
                            Experience the Unequaled Difference
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Discover why leading enterprises choose DogmaCode for their compliance and monitoring needs. Get comprehensive coverage with intelligent automation.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-[#059669] hover:bg-[#047857] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Request Live Demo
                            </button>
                            <button className="border-2 border-[#059669] text-[#059669] hover:bg-[#059669] hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                View Features
                            </button>
                        </div>
                    </div>
                </div>
                
                </div> {/* Cierre del contenedor interno con bordes */}
            </div> {/* Cierre del contenedor principal */}
        </section>
    );
};

export default PerformLineUnequaled;
