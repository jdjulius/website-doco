import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const CentralizedRuleRepository: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeRulebook, setActiveRulebook] = useState(1); // PerformLine Rulebooks activo por defecto
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    trackSectionView('centralized_rule_repository');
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

    const rulebooks = [
        {
            id: 0,
            title: "By Industry Rulebooks",
            icon: "🏢",
            color: "#64748b",
            description: "Industry-specific compliance rules tailored to your sector"
        },
        {
            id: 1,
            title: "PerformLine Rulebooks",
            icon: "⚡",
            color: "#06b6d4",
            description: "Comprehensive platform rules for optimal performance"
        },
        {
            id: 2,
            title: "Regulatory Rulebooks",
            icon: "📋",
            color: "#64748b",
            description: "Government and regulatory compliance requirements"
        }
    ];

    // Datos simulados del dashboard de reglas
    const rulesData = [
        { name: "Permissions", status: "Active", category: "System", count: 15, color: "#10b981" },
        { name: "Messaging", status: "Review", category: "Content", count: 8, color: "#f59e0b" },
        { name: "Creative Standards", status: "Active", category: "Brand", count: 12, color: "#10b981" },
        { name: "Identity Verification", status: "Pending", category: "Security", count: 6, color: "#ef4444" },
        { name: "Data Protection", status: "Active", category: "Privacy", count: 10, color: "#10b981" },
        { name: "Content Standards", status: "Review", category: "Content", count: 7, color: "#f59e0b" },
        { name: "Partner Compliance", status: "Active", category: "External", count: 9, color: "#10b981" },
        { name: "Quality Metrics", status: "Active", category: "Performance", count: 11, color: "#10b981" }
    ];

    return (
        <section id="centralized-rule-repository" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#f8fafc] via-[#e2e8f0] to-[#f1f5f9] overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Partículas sutiles */}
                <div className="absolute inset-0 opacity-10">
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-[#06b6d4] rounded-full animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${2 + Math.random() * 2}s`
                            }}
                        ></div>
                    ))}
                </div>
                
                {/* Gradientes de fondo */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#06b6d4]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#0891b2]/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Columna izquierda - Contenido */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1e40af] mb-8 leading-tight">
                            Centralized Rule Repository
                        </h2>
                        
                        <div className="space-y-6 text-gray-600 leading-relaxed">
                            <p className="text-lg">
                                Manage your rule repository within the platform for consistency and 
                                efficiency across your entire compliance program
                            </p>
                            
                            <p>
                                Deploy your rulebooks across all monitored channels for centralized 
                                knowledge to drive faster resolutions and reduce risk
                            </p>
                        </div>

                        {/* Features list */}
                        <div className="mt-8 space-y-4">
                            {[
                                "Unified rule management across all channels",
                                "Consistent enforcement and application",
                                "Faster resolution through centralized knowledge",
                                "Risk reduction through standardized processes"
                            ].map((feature, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-[#06b6d4] rounded-full"></div>
                                    <span className="text-gray-600">{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* Rulebooks selector */}
                        <div className="mt-12">
                            <h3 className="text-xl font-bold text-[#1e40af] mb-6">Available Rulebooks</h3>
                            <div className="grid grid-cols-1 gap-4">
                                {rulebooks.map((rulebook, index) => (
                                    <div
                                        key={rulebook.id}
                                        className={`
                                            p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300
                                            ${activeRulebook === index 
                                                ? 'bg-white border-[#06b6d4] shadow-lg shadow-[#06b6d4]/20' 
                                                : 'bg-white/50 border-gray-200 hover:border-[#06b6d4]/50 hover:shadow-md'
                                            }
                                        `}
                                        onClick={() => setActiveRulebook(index)}
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div 
                                                className={`
                                                    w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-300
                                                    ${activeRulebook === index ? 'scale-110' : ''}
                                                `}
                                                style={{ 
                                                    backgroundColor: activeRulebook === index ? rulebook.color : '#f1f5f9',
                                                    color: activeRulebook === index ? 'white' : '#64748b'
                                                }}
                                            >
                                                <span>{rulebook.icon}</span>
                                            </div>
                                            <div className="flex-1">
                                                <h4 className={`
                                                    font-bold transition-colors duration-300
                                                    ${activeRulebook === index ? 'text-[#06b6d4]' : 'text-gray-800'}
                                                `}>
                                                    {rulebook.title}
                                                </h4>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {rulebook.description}
                                                </p>
                                            </div>
                                            {activeRulebook === index && (
                                                <div className="text-[#06b6d4]">
                                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="mt-8">
                            <button className="bg-[#06b6d4] hover:bg-[#0891b2] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Explore Rule Repository
                            </button>
                        </div>
                    </div>

                    {/* Columna derecha - Dashboard */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '300ms'}}>
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                            {/* Header del dashboard */}
                            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="text-xl font-bold text-[#06b6d4]">dogmacode</div>
                                        <div className="w-0 h-0 border-l-[10px] border-l-[#06b6d4] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"></div>
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        Company: <span className="font-medium">Radar Inc.</span> Brand: <span className="font-medium">Campaign_1</span>
                                    </div>
                                </div>
                            </div>

                            {/* Navegación del dashboard */}
                            <div className="px-6 py-4 bg-white border-b border-gray-100">
                                <div className="flex items-center space-x-6 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <span className="w-2 h-2 bg-[#06b6d4] rounded-full"></span>
                                        <span className="text-[#06b6d4] font-medium">Rules</span>
                                    </div>
                                    <span className="text-gray-400">Management</span>
                                    <span className="text-gray-400">Reports</span>
                                    <span className="text-gray-400 ml-auto">TOTAL RULES: 87</span>
                                </div>
                            </div>

                            {/* Tabla de reglas */}
                            <div className="p-6">
                                <div className="space-y-3">
                                    {/* Header de la tabla */}
                                    <div className="grid grid-cols-4 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wide pb-2 border-b border-gray-200">
                                        <span>Rule Name</span>
                                        <span>Status</span>
                                        <span>Category</span>
                                        <span>Count</span>
                                    </div>
                                    
                                    {/* Filas de datos */}
                                    {rulesData.map((rule, index) => (
                                        <div 
                                            key={rule.name} 
                                            className={`
                                                grid grid-cols-4 gap-4 py-3 px-2 rounded-lg transition-all duration-200 hover:bg-gray-50 cursor-pointer
                                                ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}
                                            `}
                                            style={{transitionDelay: `${600 + index * 100}ms`}}
                                        >
                                            <div className="flex items-center space-x-2">
                                                <div className={`w-2 h-2 rounded-full`} style={{backgroundColor: rule.color}}></div>
                                                <span className="text-sm font-medium text-gray-800 truncate">{rule.name}</span>
                                            </div>
                                            <span className={`
                                                text-xs px-2 py-1 rounded-full font-medium w-fit
                                                ${rule.status === 'Active' ? 'bg-green-100 text-green-700' :
                                                  rule.status === 'Review' ? 'bg-yellow-100 text-yellow-700' :
                                                  'bg-red-100 text-red-700'}
                                            `}>
                                                {rule.status}
                                            </span>
                                            <span className="text-sm text-gray-600">{rule.category}</span>
                                            <span className="text-sm font-medium text-gray-800">{rule.count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Footer del dashboard */}
                            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <span>8 rules shown</span>
                                    <div className="flex items-center space-x-2">
                                        <button className="px-3 py-1 rounded border border-gray-300 hover:bg-white transition-colors">Previous</button>
                                        <button className="px-3 py-1 rounded border border-gray-300 hover:bg-white transition-colors">Next</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Rulebooks visualization */}
                        <div className="mt-8 grid grid-cols-3 gap-4">
                            {rulebooks.map((rulebook, index) => (
                                <div
                                    key={rulebook.id}
                                    className={`
                                        p-4 rounded-2xl text-center transition-all duration-500 cursor-pointer
                                        ${activeRulebook === index 
                                            ? 'bg-white shadow-lg border-2 border-[#06b6d4] scale-105' 
                                            : 'bg-white/70 shadow border border-gray-200 hover:shadow-md hover:scale-102'
                                        }
                                    `}
                                    onClick={() => setActiveRulebook(index)}
                                >
                                    <div 
                                        className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center text-white text-xl"
                                        style={{ backgroundColor: rulebook.color }}
                                    >
                                        <span>{rulebook.icon}</span>
                                    </div>
                                    <div className="space-y-2">
                                        {[...Array(4)].map((_, i) => (
                                            <div key={i} className="flex items-center space-x-2">
                                                <div className="text-[#10b981] text-xs">✓</div>
                                                <div className="flex-1 h-2 bg-gray-200 rounded-full">
                                                    <div 
                                                        className="h-full bg-gray-400 rounded-full transition-all duration-1000"
                                                        style={{width: `${60 + Math.random() * 40}%`}}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="text-xs text-gray-500 mt-2">●</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Métricas de repositorio */}
                <div className={`mt-20 grid grid-cols-1 md:grid-cols-4 gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '1200ms'}}>
                    {[
                        { metric: "87", label: "Total Rules", description: "Centralized management", icon: "📋" },
                        { metric: "12", label: "Rule Categories", description: "Organized structure", icon: "🏷️" },
                        { metric: "99%", label: "Consistency Rate", description: "Uniform application", icon: "✅" },
                        { metric: "15min", label: "Avg Resolution", description: "Faster processing", icon: "⚡" }
                    ].map((stat, index) => (
                        <div 
                            key={stat.label}
                            className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:border-[#06b6d4]/30 transition-all duration-300 group"
                        >
                            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                                {stat.icon}
                            </div>
                            <div className="text-3xl font-bold text-[#06b6d4] mb-2 group-hover:scale-110 transition-transform duration-300">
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
                    <div className="inline-block bg-gradient-to-r from-[#06b6d4]/10 to-[#0891b2]/10 rounded-2xl p-8 border border-[#06b6d4]/20">
                        <h3 className="text-3xl font-bold text-[#1e40af] mb-4">
                            Ready to Centralize Your Rules?
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Transform your compliance management with our centralized rule repository. Deploy consistent rules across all channels for better efficiency and risk reduction.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-[#06b6d4] hover:bg-[#0891b2] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                Setup Repository
                            </button>
                            <button className="border-2 border-[#06b6d4] text-[#06b6d4] hover:bg-[#06b6d4] hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                View Demo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CentralizedRuleRepository;
