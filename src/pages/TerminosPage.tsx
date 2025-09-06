import type React from 'react';
import { useNavigate } from 'react-router-dom';

const TerminosPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header simple */}
            <div className="bg-white shadow-sm">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <img
                                src="/logo-dcode.png"
                                alt="DogmaCode"
                                className="w-10 h-10 object-contain"
                            />
                            <h1 className="text-2xl font-bold">
                                <span className="text-gray-800">Dogma</span>
                                <span className="text-[#25a86b]">Code</span>
                            </h1>
                        </div>
                        <button 
                            onClick={() => navigate(-1)}
                            className="text-gray-500 hover:text-gray-700 text-sm px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                        >
                            ← Volver
                        </button>
                    </div>
                </div>
            </div>

            {/* Contenido principal */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Términos y Condiciones
                        </h1>
                        <p className="text-gray-600">DogmaCode - Soluciones Web Profesionales</p>
                        <div className="w-20 h-1 bg-[#25a86b] mx-auto mt-4"></div>
                    </div>

                    <div className="prose prose-lg max-w-none">
                        <div className="space-y-8">
                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">1</span>
                                    Alcance de los servicios
                                </h2>
                                <p className="text-gray-700 leading-relaxed">
                                    DogmaCode ofrece diseño, desarrollo y mantenimiento de sitios web, tiendas en línea y soluciones digitales personalizadas, según el plan contratado.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">2</span>
                                    Adelanto y forma de pago
                                </h2>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• Se requiere un anticipo del 50% del valor total del proyecto al momento de la contratación.</li>
                                    <li>• El 50% restante se cancela contra la entrega del sitio web o solución digital.</li>
                                    <li>• Los pagos pueden realizarse vía transferencia bancaria o PayPal.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">3</span>
                                    Tiempos de entrega
                                </h2>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• El plazo de entrega inicia una vez recibido el anticipo y todo el material necesario (logos, textos, imágenes).</li>
                                    <li>• DogmaCode se compromete a cumplir con los plazos acordados, salvo retrasos causados por falta de información o materiales por parte del cliente.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">4</span>
                                    Revisión y aprobación
                                </h2>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• Cada proyecto incluye 2 rondas de revisiones sin costo adicional.</li>
                                    <li>• Cambios mayores o adicionales se cotizan aparte.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">5</span>
                                    Garantía y soporte
                                </h2>
                                <p className="text-gray-700 leading-relaxed mb-3">
                                    DogmaCode ofrece las siguientes garantías:
                                </p>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• <strong>Entrega en tiempo:</strong> cumplimiento de plazos establecidos en contrato.</li>
                                    <li>• <strong>Funcionamiento garantizado:</strong> el sitio será entregado operativo, libre de errores técnicos atribuibles a DogmaCode.</li>
                                    <li>• <strong>Compatibilidad responsive:</strong> visualización óptima en dispositivos móviles, tablets y escritorio.</li>
                                    <li>• <strong>Optimización SEO básica:</strong> implementación de prácticas iniciales de posicionamiento.</li>
                                    <li>• <strong>Soporte post-entrega:</strong> 30 días de soporte gratuito para incidencias técnicas.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">6</span>
                                    Políticas de devolución
                                </h2>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• Si DogmaCode no cumple con el desarrollo del proyecto según lo contratado, el cliente podrá solicitar una devolución parcial o total del anticipo, según el nivel de avance.</li>
                                    <li>• No aplican devoluciones en caso de cancelación por decisión del cliente o falta de entrega de materiales requeridos.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">7</span>
                                    Derechos de autor y uso
                                </h2>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• El cliente conserva todos los derechos de su contenido (textos, logos, imágenes propias).</li>
                                    <li>• DogmaCode conserva la autoría del desarrollo hasta el pago total del proyecto.</li>
                                    <li>• Una vez liquidado, todos los derechos de uso del sitio pasan al cliente.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">8</span>
                                    Hosting y dominio
                                </h2>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• El hosting gratuito se ofrece por el período establecido en cada plan (1 o 2 años).</li>
                                    <li>• Renovaciones posteriores tienen un costo adicional, comunicado con anticipación.</li>
                                    <li>• Los dominios se registran a nombre del cliente para garantizar su propiedad.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">9</span>
                                    Confidencialidad
                                </h2>
                                <p className="text-gray-700 leading-relaxed">
                                    Toda la información proporcionada por el cliente será tratada con estricta confidencialidad y no será compartida con terceros sin autorización expresa.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="w-8 h-8 bg-[#25a86b] text-white rounded-full flex items-center justify-center text-sm mr-3">10</span>
                                    Limitación de responsabilidad
                                </h2>
                                <p className="text-gray-700 leading-relaxed mb-3">
                                    DogmaCode no será responsable por:
                                </p>
                                <ul className="text-gray-700 leading-relaxed space-y-2">
                                    <li>• Caídas de servicio causadas por proveedores de hosting o terceros.</li>
                                    <li>• Problemas derivados de modificaciones hechas por el cliente o terceros no autorizados.</li>
                                    <li>• Contenido subido por el cliente (textos, imágenes, videos, etc.).</li>
                                </ul>
                            </section>
                        </div>

                        {/* Información de contacto */}
                        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Información de contacto</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                                <div>
                                    <p><strong>Email:</strong> info@dogmacode.com</p>
                                    <p><strong>WhatsApp:</strong> +502 1234-5678</p>
                                </div>
                                <div>
                                    <p><strong>Ubicación:</strong> Ciudad de Guatemala, Guatemala</p>
                                    <p><strong>Horario:</strong> Lun - Vie: 8:00 AM - 6:00 PM</p>
                                </div>
                            </div>
                        </div>

                        {/* Fecha de actualización */}
                        <div className="mt-8 text-center text-sm text-gray-500">
                            <p>Última actualización: Agosto 2025</p>
                            <p>© {new Date().getFullYear()} DogmaCode. Todos los derechos reservados.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TerminosPage;
