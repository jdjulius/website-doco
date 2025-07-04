import React, { useState, useEffect, useRef } from 'react';
import { trackSectionView } from '../../utils/analytics';

const TechnologyAtScale: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [selectedRulebook, setSelectedRulebook] = useState('PerformLine');
    const [hoveredRule, setHoveredRule] = useState<number | null>(null);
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
        { id: 'PerformLine', name: 'PerformLine', rules: 847, category: 'Compliance', color: '#4fc3f7' },
        { id: 'FTC', name: 'FTC Guidelines', rules: 523, category: 'Federal', color: '#29b6f6' },
        { id: 'FDA', name: 'FDA Regulations', rules: 692, category: 'Health', color: '#26c6da' },
        { id: 'FINRA', name: 'FINRA Rules', rules: 456, category: 'Financial', color: '#42a5f5' },
        { id: 'Custom', name: 'Custom Rules', rules: 234, category: 'Internal', color: '#5c6bc0' }
    ];

    const rulesData = {
        PerformLine: [
            { id: 1, title: 'Disclosure Requirements', category: 'Transparency', severity: 'High', updated: '2024-01-15', status: 'Active' },
            { id: 2, title: 'Substantiation Standards', category: 'Claims', severity: 'Critical', updated: '2024-01-10', status: 'Active' },
            { id: 3, title: 'Material Connection', category: 'Endorsements', severity: 'High', updated: '2024-01-08', status: 'Active' },
            { id: 4, title: 'Clear Prominence', category: 'Disclaimers', severity: 'Medium', updated: '2024-01-05', status: 'Active' },
            { id: 5, title: 'Native Advertising', category: 'Content', severity: 'High', updated: '2024-01-03', status: 'Active' }
        ],
        FTC: [
            { id: 6, title: 'Truth in Advertising', category: 'General', severity: 'Critical', updated: '2023-12-20', status: 'Active' },
            { id: 7, title: 'Endorsement Guidelines', category: 'Social Media', severity: 'High', updated: '2023-12-18', status: 'Active' },
            { id: 8, title: 'Health Claims', category: 'Medical', severity: 'Critical', updated: '2023-12-15', status: 'Active' }
        ],
        FDA: [
            { id: 9, title: 'Drug Claims Validation', category: 'Pharmaceutical', severity: 'Critical', updated: '2023-12-12', status: 'Active' },
            { id: 10, title: 'Supplement Guidelines', category: 'Dietary', severity: 'High', updated: '2023-12-10', status: 'Active' }
        ],
        FINRA: [
            { id: 11, title: 'Investment Disclaimers', category: 'Securities', severity: 'Critical', updated: '2023-12-08', status: 'Active' },
            { id: 12, title: 'Risk Disclosure', category: 'Trading', severity: 'High', updated: '2023-12-05', status: 'Active' }
        ],
        Custom: [
            { id: 13, title: 'Brand Guidelines', category: 'Internal', severity: 'Medium', updated: '2023-12-01', status: 'Active' },
            { id: 14, title: 'Content Standards', category: 'Quality', severity: 'Medium', updated: '2023-11-28', status: 'Active' }
        ]
    };

    const metrics = [
        { label: 'Total Rules', value: '2,752', trend: '+12%', icon: '📋' },
        { label: 'Active Rulebooks', value: '5', trend: '+1', icon: '📚' },
        { label: 'Updates This Month', value: '47', trend: '+8%', icon: '🔄' },
        { label: 'Compliance Rate', value: '99.7%', trend: '+0.3%', icon: '✅' }
    ];

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'Critical': return 'text-red-400 bg-red-500/20';
            case 'High': return 'text-orange-400 bg-orange-500/20';
            case 'Medium': return 'text-yellow-400 bg-yellow-500/20';
            default: return 'text-green-400 bg-green-500/20';
        }
    };

    const selectedRulebookData = rulebooks.find(rb => rb.id === selectedRulebook);
    const currentRules = rulesData[selectedRulebook as keyof typeof rulesData] || [];

    return (
        <section id="centralized-rule-repository" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-[#0a1628] via-[#1e3a5f] to-[#0a1628] overflow-hidden">
            {/* Bordes laterales decorativos */}
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-[#4fc3f7]/50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-[#4fc3f7]/50 to-transparent"></div>
            
            {/* Bordes laterales más anchos con gradiente */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#4fc3f7]/5 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#4fc3f7]/5 to-transparent pointer-events-none"></div>
            
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="w-full h-full" style={{
                        backgroundImage: 'linear-gradient(#4fc3f7 1px, transparent 1px), linear-gradient(90deg, #4fc3f7 1px, transparent 1px)',
                        backgroundSize: '60px 60px'
                    }}></div>
                </div>
                
                {/* Gradientes flotantes */}
                <div className="absolute top-20 right-20 w-96 h-96 bg-[#4fc3f7]/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#29b6f6]/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                {/* Contenedor interno con bordes adicionales */}
                <div className="relative">
                    {/* Bordes internos sutiles */}
                    <div className="absolute inset-y-0 -left-4 w-px bg-gradient-to-b from-transparent via-[#4fc3f7]/20 to-transparent"></div>
                    <div className="absolute inset-y-0 -right-4 w-px bg-gradient-to-b from-transparent via-[#4fc3f7]/20 to-transparent"></div>
                
                    {/* Header */}
                    <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <div className="inline-block mb-6">
                            <span className="bg-[#4fc3f7]/20 text-[#4fc3f7] px-4 py-2 rounded-full text-sm font-medium border border-[#4fc3f7]/30">
                                Centralized Rule Management
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Centralized{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4fc3f7] to-[#29b6f6]">
                                Rule Repository
                            </span>
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            Manage all your compliance rules in one unified platform. Access, update, and monitor regulatory guidelines across multiple jurisdictions and frameworks.
                        </p>
                    </div>

                    {/* Métricas superiores */}
                    <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '300ms'}}>
                        {metrics.map((metric, index) => (
                            <div key={metric.label} className="bg-gradient-to-br from-[#ffffff]/10 to-[#ffffff]/5 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-[#4fc3f7]/50 transition-all duration-300 group">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-2xl">{metric.icon}</span>
                                    <span className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded-full">
                                        {metric.trend}
                                    </span>
                                </div>
                                <div className="text-2xl font-bold text-white mb-1 group-hover:text-[#4fc3f7] transition-colors duration-300">
                                    {metric.value}
                                </div>
                                <div className="text-sm text-gray-400">
                                    {metric.label}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Dashboard principal */}
                    <div className={`bg-gradient-to-br from-[#ffffff]/10 to-[#ffffff]/5 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '600ms'}}>
                        
                        {/* Header del dashboard */}
                        <div className="p-6 border-b border-white/10">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Rule Repository Dashboard</h3>
                                    <p className="text-gray-400">Manage and monitor all compliance rulebooks</p>
                                </div>
                                <div className="flex gap-3">
                                    <button className="bg-[#4fc3f7] hover:bg-[#29b6f6] text-white px-4 py-2 rounded-lg transition-colors duration-300 flex items-center gap-2">
                                        <span>➕</span>
                                        Add Rule
                                    </button>
                                    <button className="border border-[#4fc3f7] text-[#4fc3f7] hover:bg-[#4fc3f7] hover:text-white px-4 py-2 rounded-lg transition-all duration-300">
                                        Export
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="p-6">
                            {/* Selector de Rulebooks */}
                            <div className="mb-8">
                                <h4 className="text-lg font-semibold text-white mb-4">Select Rulebook</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                    {rulebooks.map((rulebook) => (
                                        <button
                                            key={rulebook.id}
                                            onClick={() => setSelectedRulebook(rulebook.id)}
                                            className={`
                                                relative p-4 rounded-xl border-2 transition-all duration-300 group
                                                ${selectedRulebook === rulebook.id 
                                                    ? 'border-[#4fc3f7] bg-[#4fc3f7]/10' 
                                                    : 'border-white/20 hover:border-[#4fc3f7]/50 bg-white/5'
                                                }
                                            `}
                                        >
                                            <div className="text-center">
                                                <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${selectedRulebook === rulebook.id ? 'bg-[#4fc3f7]' : 'bg-gray-500'}`}></div>
                                                <div className="text-white font-medium text-sm mb-1">{rulebook.name}</div>
                                                <div className="text-xs text-gray-400 mb-2">{rulebook.category}</div>
                                                <div className="text-lg font-bold text-[#4fc3f7]">{rulebook.rules}</div>
                                                <div className="text-xs text-gray-500">rules</div>
                                            </div>
                                            {selectedRulebook === rulebook.id && (
                                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#4fc3f7]/20 to-[#29b6f6]/20 pointer-events-none"></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Información del rulebook seleccionado */}
                            {selectedRulebookData && (
                                <div className="mb-8 bg-gradient-to-r from-[#4fc3f7]/10 to-[#29b6f6]/10 rounded-xl p-6 border border-[#4fc3f7]/20">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h5 className="text-xl font-bold text-white mb-2">{selectedRulebookData.name}</h5>
                                            <p className="text-gray-300">Category: {selectedRulebookData.category} • {selectedRulebookData.rules} active rules</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-[#4fc3f7]">{selectedRulebookData.rules}</div>
                                            <div className="text-sm text-gray-400">Total Rules</div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tabla de reglas */}
                            <div className="bg-white/5 rounded-xl overflow-hidden">
                                <div className="p-4 border-b border-white/10">
                                    <h5 className="text-lg font-semibold text-white">Rules in {selectedRulebookData?.name}</h5>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-white/10">
                                                <th className="text-left p-4 text-gray-300 font-medium">Rule Title</th>
                                                <th className="text-left p-4 text-gray-300 font-medium">Category</th>
                                                <th className="text-left p-4 text-gray-300 font-medium">Severity</th>
                                                <th className="text-left p-4 text-gray-300 font-medium">Last Updated</th>
                                                <th className="text-left p-4 text-gray-300 font-medium">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentRules.map((rule) => (
                                                <tr 
                                                    key={rule.id}
                                                    className={`
                                                        border-b border-white/5 hover:bg-white/5 transition-colors duration-200 cursor-pointer
                                                        ${hoveredRule === rule.id ? 'bg-[#4fc3f7]/5' : ''}
                                                    `}
                                                    onMouseEnter={() => setHoveredRule(rule.id)}
                                                    onMouseLeave={() => setHoveredRule(null)}
                                                >
                                                    <td className="p-4">
                                                        <div className="text-white font-medium">{rule.title}</div>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full text-xs">
                                                            {rule.category}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(rule.severity)}`}>
                                                            {rule.severity}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-gray-300 text-sm">{rule.updated}</td>
                                                    <td className="p-4">
                                                        <span className="bg-green-500/20 text-green-300 px-2 py-1 rounded-full text-xs">
                                                            {rule.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call to action */}
                    <div className={`text-center mt-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{transitionDelay: '900ms'}}>
                        <div className="inline-block bg-gradient-to-r from-[#4fc3f7]/10 to-[#29b6f6]/10 rounded-2xl p-8 border border-[#4fc3f7]/20">
                            <h3 className="text-2xl font-bold text-white mb-4">
                                Streamline Your Compliance Management
                            </h3>
                            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                                Centralize all your regulatory rules in one powerful platform. Keep your compliance framework organized, updated, and accessible to your entire team.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="bg-[#4fc3f7] hover:bg-[#29b6f6] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                    Start Free Trial
                                </button>
                                <button className="border-2 border-[#4fc3f7] text-[#4fc3f7] hover:bg-[#4fc3f7] hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                                    Request Demo
                                </button>
                            </div>
                        </div>
                    </div>
                    
                </div> {/* Cierre del contenedor interno con bordes */}
            </div> {/* Cierre del contenedor principal */}
        </section>
    );
};

export default TechnologyAtScale;
