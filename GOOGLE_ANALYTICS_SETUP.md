# Configuración de Google Analytics 4 (GA4)

## 📋 Resumen

Este proyecto incluye Google Analytics 4 completamente configurado para trackear el comportamiento de los usuarios y medir el rendimiento del sitio web.

## 🔧 Configuración Inicial

### 1. Obtener tu ID de Google Analytics

1. Ve a [Google Analytics](https://analytics.google.com/)
2. Crea una cuenta o inicia sesión
3. Configura una nueva propiedad para tu sitio web
4. Copia tu **Measurement ID** (formato: `G-XXXXXXXXXX`)

### 2. Configurar el ID en el proyecto

1. **Actualiza el archivo `src/utils/analytics.ts`**:

   ```typescript
   export const GA_TRACKING_ID = "G-TU-ID-AQUI"; // Reemplaza con tu ID real
   ```

2. **Actualiza el archivo `index.html`**:
   ```html
   <script
     async
     src="https://www.googletagmanager.com/gtag/js?id=G-TU-ID-AQUI"
   ></script>
   ```

## 📊 Eventos que se están Trackeando

### Eventos Automáticos

- **Vistas de página**: Cuando se carga la página
- **Vistas de sección**: Cuando una sección se hace visible (scroll)

### Eventos de Interacción

- **Clics en beneficios**: Cuando un usuario hace clic en una tarjeta de beneficio
- **Clics en servicios**: Cuando un usuario muestra interés en un servicio
- **Clics en portafolio**: Cuando un usuario ve un proyecto
- **Clics en WhatsApp**: Cuando un usuario hace clic en el botón de WhatsApp
- **Envío de formularios**: Cuando un usuario envía el formulario de contacto
- **Interés en planes**: Cuando un usuario selecciona un plan específico

### Secciones Trackeadas

- Hero Section
- Beneficios
- Servicios
- Portafolio
- Contacto
- Y más...

## 🛠️ Funciones Disponibles

### Trackear eventos personalizados

```typescript
import { trackEvent } from "./utils/analytics";

// Evento básico
trackEvent("click", "button", "header_cta");

// Con valor numérico
trackEvent("purchase", "ecommerce", "plan_premium", 599);
```

### Trackear vistas de página

```typescript
import { trackPageView } from "./utils/analytics";

trackPageView("/nueva-pagina", "Título de la Página");
```

### Eventos específicos del negocio

```typescript
import {
  trackFormSubmission,
  trackSectionView,
  trackButtonClick,
  trackServiceInterest,
  trackWhatsAppClick,
  trackEmailClick,
  trackPortfolioView,
} from "./utils/analytics";

// Ejemplos de uso
trackFormSubmission("contact_form", "Plan Premium");
trackSectionView("servicios");
trackButtonClick("cta_button", "hero_section");
trackServiceInterest("Desarrollo Web");
trackWhatsAppClick();
trackEmailClick();
trackPortfolioView("Restaurante Gourmet");
```

## 📈 Reportes Útiles en Google Analytics

### 1. **Eventos en Tiempo Real**

- Ve a: Informes > En tiempo real > Eventos
- Observa los eventos que se disparan mientras navegas

### 2. **Engagement del Usuario**

- Ve a: Informes > Engagement > Eventos
- Analiza qué secciones y elementos generan más interacción

### 3. **Conversiones**

- Ve a: Informes > Conversiones
- Configura events como conversiones (ej: form_submit)

### 4. **Rutas de Usuario**

- Ve a: Explorar > Análisis de rutas
- Observa cómo navegan los usuarios por el sitio

## 🎯 Eventos Más Importantes para el Negocio

1. **`form_submit`**: Formularios enviados (conversión principal)
2. **`plan_interest`**: Interés en planes específicos
3. **`whatsapp_click`**: Contacto directo por WhatsApp
4. **`service_interest`**: Interés en servicios específicos
5. **`section_view`**: Engagement con contenido específico

## 🔍 Debugging

### Verificar que Analytics funciona:

1. **En desarrollo**: Abre la consola del navegador y busca logs de gtag
2. **Google Tag Assistant**: Instala la extensión de Chrome
3. **Real-time reports**: Ve a GA4 > Real-time y navega por tu sitio

### Problemas comunes:

- **Eventos no aparecen**: Verifica que el GA_TRACKING_ID esté correcto
- **Solo funciona en producción**: GA4 funciona también en localhost
- **Datos retrasados**: Los eventos pueden tardar hasta 24 horas en aparecer en algunos reportes

## 🚀 Configuración para Producción

1. Reemplaza el ID de prueba con tu ID real de producción
2. Verifica que el dominio esté configurado en GA4
3. Configura conversiones para los eventos importantes
4. Crea audiencias basadas en comportamiento
5. Configura alertas para eventos críticos

## 📝 Notas Adicionales

- **Privacy**: El código implementado respeta las configuraciones de cookies
- **Performance**: Los scripts se cargan de forma asíncrona
- **GDPR**: Considera implementar un banner de cookies si es necesario
- **Data Retention**: Configura la retención de datos según tus necesidades

## 🔗 Enlaces Útiles

- [Google Analytics 4 Documentation](https://developers.google.com/analytics/devguides/collection/ga4)
- [GA4 Event Reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)
- [Google Tag Manager (alternativa avanzada)](https://tagmanager.google.com/)

---

**¡Importante!** Recuerda reemplazar `G-XXXXXXXXXX` con tu ID real de Google Analytics antes de subir a producción.
