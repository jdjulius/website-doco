import type React from 'react';
import { useNavigate } from 'react-router-dom';

const CookiesPage: React.FC = () => {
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
                            Política de Cookies
                        </h1>
                        <p className="text-gray-600">DogmaCode - Soluciones Web Profesionales</p>
                        <div className="w-20 h-1 bg-[#25a86b] mx-auto mt-4"></div>
                    </div>

                    <div className="prose prose-lg max-w-none">
                        <div className="space-y-8">
                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">1. ¿Qué son las cookies?</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Las cookies son pequeños archivos de texto que se almacenan en tu navegador o dispositivo cuando 
                                        visitas nuestro sitio web. Contienen información que ayuda a los sitios web a recordar información 
                                        sobre tu visita, como tus preferencias de idioma y otros ajustes.
                                    </p>
                                    <p className="text-gray-700 leading-relaxed">
                                        Las cookies facilitan tu próxima visita y hacen que el sitio te resulte más útil al personalizar 
                                        el contenido según tus necesidades.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">2. ¿Cómo utilizamos las cookies?</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Utilizamos cookies para varios propósitos que mejoran tu experiencia en nuestro sitio web:
                                    </p>
                                    <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                                        <li>• <strong>Funcionalidad del sitio:</strong> Recordar tus preferencias y configuraciones</li>
                                        <li>• <strong>Análisis de tráfico:</strong> Entender cómo los visitantes usan nuestro sitio</li>
                                        <li>• <strong>Mejora del rendimiento:</strong> Optimizar la velocidad y funcionalidad del sitio</li>
                                        <li>• <strong>Personalización:</strong> Adaptar el contenido a tus intereses y necesidades</li>
                                        <li>• <strong>Seguridad:</strong> Proteger contra fraude y mejorar la seguridad del sitio</li>
                                    </ul>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Tipos de cookies que utilizamos</h2>
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-3">Cookies esenciales (Siempre activas)</h3>
                                        <div className="bg-blue-50 p-4 rounded-lg">
                                            <p className="text-gray-700 leading-relaxed mb-2">
                                                Estas cookies son necesarias para el funcionamiento básico del sitio web y no se pueden desactivar.
                                            </p>
                                            <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                                <li>• Cookies de sesión para navegación segura</li>
                                                <li>• Cookies de autenticación y seguridad</li>
                                                <li>• Cookies para el funcionamiento de formularios</li>
                                                <li>• Cookies de accesibilidad y preferencias básicas</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-3">Cookies de análisis y rendimiento</h3>
                                        <div className="bg-green-50 p-4 rounded-lg">
                                            <p className="text-gray-700 leading-relaxed mb-2">
                                                Nos ayudan a entender cómo los visitantes interactúan con nuestro sitio web recopilando información de forma anónima.
                                            </p>
                                            <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                                <li>• <strong>Google Analytics:</strong> Análisis de tráfico web y comportamiento de usuarios</li>
                                                <li>• <strong>Cookies de rendimiento:</strong> Tiempo de carga y errores del sitio</li>
                                                <li>• <strong>Métricas de uso:</strong> Páginas más visitadas y rutas de navegación</li>
                                                <li>• <strong>Análisis de conversión:</strong> Efectividad de formularios de contacto</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-3">Cookies de funcionalidad</h3>
                                        <div className="bg-purple-50 p-4 rounded-lg">
                                            <p className="text-gray-700 leading-relaxed mb-2">
                                                Permiten que el sitio web recuerde las decisiones que tomas para proporcionarte una experiencia más personalizada.
                                            </p>
                                            <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                                <li>• Preferencias de idioma y región</li>
                                                <li>• Configuraciones de accesibilidad (tamaño de fuente, contraste)</li>
                                                <li>• Recordar información del formulario de contacto</li>
                                                <li>• Preferencias de visualización del sitio</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-3">Cookies de marketing y publicidad</h3>
                                        <div className="bg-orange-50 p-4 rounded-lg">
                                            <p className="text-gray-700 leading-relaxed mb-2">
                                                Se utilizan para hacer que los mensajes publicitarios sean más relevantes para ti (solo con tu consentimiento explícito).
                                            </p>
                                            <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                                <li>• Personalización de contenido según intereses</li>
                                                <li>• Seguimiento de campañas de marketing</li>
                                                <li>• Análisis de efectividad de contenido promocional</li>
                                                <li>• Retargeting para mostrar contenido relevante</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Cookies de terceros</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Algunos de nuestros socios de confianza también pueden establecer cookies en nuestro sitio:
                                    </p>
                                    <div className="space-y-4">
                                        <div className="border-l-4 border-blue-500 pl-4">
                                            <h4 className="font-medium text-gray-800 mb-2">Google Analytics</h4>
                                            <ul className="text-gray-700 text-sm space-y-1">
                                                <li>• <strong>Propósito:</strong> Análisis de tráfico web y comportamiento de usuarios</li>
                                                <li>• <strong>Duración:</strong> Hasta 24 meses</li>
                                                <li>• <strong>Datos recopilados:</strong> Información de navegación anónima</li>
                                                <li>• <strong>Más información:</strong> <a href="https://policies.google.com/privacy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Política de Google</a></li>
                                            </ul>
                                        </div>
                                        <div className="border-l-4 border-green-500 pl-4">
                                            <h4 className="font-medium text-gray-800 mb-2">Servicios de hosting y CDN</h4>
                                            <ul className="text-gray-700 text-sm space-y-1">
                                                <li>• <strong>Propósito:</strong> Optimización de rendimiento y seguridad</li>
                                                <li>• <strong>Duración:</strong> Sesión o hasta 1 año</li>
                                                <li>• <strong>Datos recopilados:</strong> Información técnica de navegación</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Duración de las cookies</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Las cookies que utilizamos tienen diferentes períodos de duración:
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h4 className="font-medium text-gray-800 mb-2">Cookies de sesión</h4>
                                            <p className="text-gray-700 text-sm">
                                                Se eliminan automáticamente cuando cierras tu navegador. Son esenciales para la funcionalidad básica del sitio.
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h4 className="font-medium text-gray-800 mb-2">Cookies persistentes</h4>
                                            <p className="text-gray-700 text-sm">
                                                Permanecen en tu dispositivo durante un período específico (desde días hasta años) para recordar tus preferencias.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <h4 className="font-medium text-gray-800 mb-2">Períodos típicos de duración:</h4>
                                        <ul className="text-gray-700 text-sm space-y-1 ml-4">
                                            <li>• <strong>Cookies esenciales:</strong> Sesión del navegador</li>
                                            <li>• <strong>Cookies de preferencias:</strong> 1 año</li>
                                            <li>• <strong>Cookies de análisis:</strong> 24 meses</li>
                                            <li>• <strong>Cookies de marketing:</strong> 30 días (con consentimiento)</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Cómo controlar y gestionar las cookies</h2>
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-3">Configuración del navegador</h3>
                                        <p className="text-gray-700 leading-relaxed mb-4">
                                            Todos los navegadores modernos te permiten controlar las cookies. Puedes:
                                        </p>
                                        <ul className="text-gray-700 leading-relaxed space-y-2 ml-4">
                                            <li>• <strong>Ver cookies almacenadas:</strong> Revisar qué cookies están en tu dispositivo</li>
                                            <li>• <strong>Eliminar cookies:</strong> Borrar todas o cookies específicas</li>
                                            <li>• <strong>Bloquear cookies:</strong> Impedir que sitios establezcan nuevas cookies</li>
                                            <li>• <strong>Configurar excepciones:</strong> Permitir cookies solo de sitios específicos</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 mb-3">Guías por navegador</h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-3">
                                                <div className="bg-gray-50 p-3 rounded">
                                                    <h4 className="font-medium text-gray-800 mb-1">Google Chrome</h4>
                                                    <p className="text-gray-700 text-sm">Configuración → Privacidad y seguridad → Cookies y otros datos del sitio</p>
                                                </div>
                                                <div className="bg-gray-50 p-3 rounded">
                                                    <h4 className="font-medium text-gray-800 mb-1">Mozilla Firefox</h4>
                                                    <p className="text-gray-700 text-sm">Preferencias → Privacidad y seguridad → Cookies y datos del sitio</p>
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="bg-gray-50 p-3 rounded">
                                                    <h4 className="font-medium text-gray-800 mb-1">Safari</h4>
                                                    <p className="text-gray-700 text-sm">Preferencias → Privacidad → Gestionar datos del sitio web</p>
                                                </div>
                                                <div className="bg-gray-50 p-3 rounded">
                                                    <h4 className="font-medium text-gray-800 mb-1">Microsoft Edge</h4>
                                                    <p className="text-gray-700 text-sm">Configuración → Cookies y permisos del sitio → Cookies y datos del sitio</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-yellow-50 p-4 rounded-lg">
                                        <h4 className="font-medium text-gray-800 mb-2">⚠️ Importante a considerar</h4>
                                        <p className="text-gray-700 text-sm">
                                            Si decides bloquear o eliminar cookies, algunas funciones de nuestro sitio web pueden no funcionar 
                                            correctamente, como formularios de contacto, preferencias guardadas o análisis de rendimiento.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Herramientas de exclusión específicas</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Para servicios específicos, puedes optar por no participar directamente:
                                    </p>
                                    <div className="space-y-3">
                                        <div className="border border-gray-200 p-4 rounded-lg">
                                            <h4 className="font-medium text-gray-800 mb-2">Google Analytics</h4>
                                            <p className="text-gray-700 text-sm mb-2">
                                                Puedes desactivar Google Analytics instalando el complemento de exclusión:
                                            </p>
                                            <a 
                                                href="https://tools.google.com/dlpage/gaoptout" 
                                                className="text-blue-600 hover:underline text-sm"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Descargar complemento de exclusión de Google Analytics
                                            </a>
                                        </div>
                                        <div className="border border-gray-200 p-4 rounded-lg">
                                            <h4 className="font-medium text-gray-800 mb-2">Do Not Track</h4>
                                            <p className="text-gray-700 text-sm">
                                                Respetamos las señales "Do Not Track" de tu navegador cuando están activadas. 
                                                Esto limitará el seguimiento de análisis no esenciales.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Actualizaciones de esta política</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Podemos actualizar esta política de cookies ocasionalmente para reflejar cambios en nuestras 
                                        prácticas o por razones legales y operativas. Las actualizaciones significativas incluirán:
                                    </p>
                                    <ul className="text-gray-700 leading-relaxed space-y-1 ml-4">
                                        <li>• Nuevos tipos de cookies implementadas</li>
                                        <li>• Cambios en socios de terceros</li>
                                        <li>• Modificaciones en períodos de retención</li>
                                        <li>• Mejoras en herramientas de control de usuario</li>
                                    </ul>
                                    <div className="bg-blue-50 p-4 rounded-lg mt-4">
                                        <p className="text-gray-700 text-sm">
                                            <strong>Notificación de cambios:</strong> Te informaremos sobre cambios importantes mediante 
                                            un banner en el sitio web o por email si tienes una cuenta con nosotros.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Contacto y consultas</h2>
                                <div className="space-y-4">
                                    <p className="text-gray-700 leading-relaxed">
                                        Si tienes preguntas específicas sobre nuestra política de cookies, el uso de datos o 
                                        deseas ejercer tus derechos de privacidad, puedes contactarnos:
                                    </p>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <ul className="text-gray-700 leading-relaxed space-y-2">
                                            <li><strong>Email:</strong> info@dogmacode.com</li>
                                            <li><strong>Asunto sugerido:</strong> "Consulta sobre Cookies"</li>
                                            <li><strong>Tiempo de respuesta:</strong> Máximo 72 horas laborales</li>
                                            <li><strong>Idiomas disponibles:</strong> Español e Inglés</li>
                                        </ul>
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-lg">
                                        <h4 className="font-medium text-gray-800 mb-2">Compromisos de servicio</h4>
                                        <ul className="text-gray-700 text-sm space-y-1 ml-4">
                                            <li>• Respuesta rápida y personalizada a tus consultas</li>
                                            <li>• Explicaciones claras sobre el uso de cookies en nuestro sitio</li>
                                            <li>• Asistencia para configurar tus preferencias de privacidad</li>
                                            <li>• Información actualizada sobre nuestras prácticas de datos</li>
                                        </ul>
                                    </div>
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

export default CookiesPage;
