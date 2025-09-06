import type React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacidadPage: React.FC = () => {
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
                            Política de Privacidad
                        </h1>
                        <p className="text-gray-600">DogmaCode - Soluciones Web Profesionales</p>
                        <div className="w-20 h-1 bg-[#25a86b] mx-auto mt-4"></div>
                    </div>

                    <div className="prose prose-lg max-w-none">
                        <div className="space-y-8">
                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Información que recopilamos</h2>
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-2">Información personal directa</h3>
                                        <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                            <li>• Nombre completo y empresa</li>
                                            <li>• Dirección de correo electrónico</li>
                                            <li>• Número de teléfono</li>
                                            <li>• Información del proyecto o requerimientos específicos</li>
                                            <li>• Datos de facturación cuando corresponda</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-2">Información técnica automática</h3>
                                        <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                            <li>• Dirección IP y ubicación geográfica aproximada</li>
                                            <li>• Tipo de navegador y dispositivo utilizado</li>
                                            <li>• Páginas visitadas y tiempo de navegación</li>
                                            <li>• Fuente de referencia (cómo llegaste a nuestro sitio)</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Cómo usamos tu información</h2>
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-2">Servicios principales</h3>
                                        <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                            <li>• Responder a tus consultas y elaborar cotizaciones personalizadas</li>
                                            <li>• Desarrollar proyectos web según tus requerimientos específicos</li>
                                            <li>• Comunicar actualizaciones sobre el progreso de tu proyecto</li>
                                            <li>• Brindar soporte técnico y mantenimiento post-entrega</li>
                                            <li>• Procesar pagos y generar facturas</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-2">Mejora del servicio</h3>
                                        <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                            <li>• Analizar el uso del sitio web para mejorar la experiencia</li>
                                            <li>• Personalizar el contenido según tus intereses</li>
                                            <li>• Enviar información relevante sobre nuestros servicios (con tu consentimiento)</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Cookies y tecnologías de seguimiento</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Utilizamos cookies y tecnologías similares para mejorar tu experiencia en nuestro sitio web:
                                    </p>
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-2">Tipos de cookies que utilizamos</h3>
                                        <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                                            <li>• <strong>Cookies esenciales:</strong> Necesarias para el funcionamiento básico del sitio</li>
                                            <li>• <strong>Cookies de análisis:</strong> Google Analytics para entender cómo interactúas con nuestro sitio</li>
                                            <li>• <strong>Cookies de preferencias:</strong> Recordar tus configuraciones y preferencias</li>
                                            <li>• <strong>Cookies de marketing:</strong> Para mostrar contenido relevante (solo con tu consentimiento)</li>
                                        </ul>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">
                                        Puedes configurar tu navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del sitio.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Compartir información con terceros</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        No vendemos ni alquilamos tu información personal. Solo compartimos datos en las siguientes circunstancias:
                                    </p>
                                    <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                                        <li>• <strong>Proveedores de servicios:</strong> Servicios de hosting, email y análisis (bajo acuerdos de confidencialidad)</li>
                                        <li>• <strong>Cumplimiento legal:</strong> Cuando sea requerido por ley o autoridades competentes</li>
                                        <li>• <strong>Protección de derechos:</strong> Para proteger nuestros derechos legales o de terceros</li>
                                        <li>• <strong>Con tu consentimiento:</strong> En cualquier otra circunstancia con tu autorización explícita</li>
                                    </ul>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Protección y seguridad de datos</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Implementamos múltiples capas de seguridad para proteger tu información:
                                    </p>
                                    <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                                        <li>• <strong>Cifrado:</strong> Conexiones HTTPS/SSL para todas las comunicaciones</li>
                                        <li>• <strong>Acceso restringido:</strong> Solo personal autorizado puede acceder a datos personales</li>
                                        <li>• <strong>Almacenamiento seguro:</strong> Servidores protegidos con medidas de seguridad física y digital</li>
                                        <li>• <strong>Monitoreo continuo:</strong> Supervisión constante de posibles amenazas de seguridad</li>
                                        <li>• <strong>Actualizaciones regulares:</strong> Mantenimiento y actualización de sistemas de seguridad</li>
                                    </ul>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Tus derechos y opciones</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Tienes derecho a controlar cómo manejamos tu información personal:
                                    </p>
                                    <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                                        <li>• <strong>Acceso:</strong> Solicitar una copia de la información que tenemos sobre ti</li>
                                        <li>• <strong>Rectificación:</strong> Corregir información incorrecta o incompleta</li>
                                        <li>• <strong>Eliminación:</strong> Solicitar la eliminación de tus datos (sujeto a obligaciones legales)</li>
                                        <li>• <strong>Portabilidad:</strong> Recibir tus datos en un formato estructurado y legible</li>
                                        <li>• <strong>Oposición:</strong> Oponerte al procesamiento de tus datos para fines específicos</li>
                                        <li>• <strong>Limitación:</strong> Solicitar la limitación del procesamiento de tus datos</li>
                                    </ul>
                                    <p className="text-gray-700 leading-relaxed">
                                        Para ejercer cualquiera de estos derechos, contáctanos en info@dogmacode.com
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Retención de datos</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Conservamos tu información personal solo durante el tiempo necesario para los fines establecidos:
                                    </p>
                                    <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                                        <li>• <strong>Datos de contacto:</strong> Mientras mantengas una relación comercial con nosotros</li>
                                        <li>• <strong>Datos del proyecto:</strong> Durante la duración del proyecto y período de garantía</li>
                                        <li>• <strong>Datos de facturación:</strong> Según requerimientos legales y fiscales (generalmente 5-7 años)</li>
                                        <li>• <strong>Datos de marketing:</strong> Hasta que solicites su eliminación o retires tu consentimiento</li>
                                    </ul>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Transferencias internacionales</h2>
                                <p className="text-gray-700 leading-relaxed">
                                    Algunos de nuestros proveedores de servicios pueden estar ubicados fuera de tu país. En estos casos, 
                                    nos aseguramos de que existan salvaguardas adecuadas para proteger tu información, incluyendo 
                                    cláusulas contractuales estándar y certificaciones de adequación.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Actualizaciones de esta política</h2>
                                <p className="text-gray-700 leading-relaxed">
                                    Podemos actualizar esta política de privacidad ocasionalmente para reflejar cambios en nuestras 
                                    prácticas o por razones legales. Te notificaremos sobre cambios significativos por email o 
                                    mediante un aviso prominente en nuestro sitio web.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Contacto y consultas</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Si tienes preguntas, inquietudes o deseas ejercer tus derechos sobre esta política de privacidad, 
                                        puedes contactarnos a través de:
                                    </p>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <ul className="text-gray-700 leading-relaxed space-y-2">
                                            <li><strong>Email:</strong> info@dogmacode.com</li>
                                            <li><strong>Asunto:</strong> "Consulta sobre Privacidad"</li>
                                            <li><strong>Tiempo de respuesta:</strong> Máximo 72 horas laborales</li>
                                        </ul>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed text-sm">
                                        Nos comprometemos a responder tus consultas de manera oportuna y a trabajar contigo para 
                                        resolver cualquier inquietud sobre el manejo de tu información personal.
                                    </p>
                                </div>
                            </section>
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

export default PrivacidadPage;
