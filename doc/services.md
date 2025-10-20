# Documentación de Servicios

## Servicios Externos y APIs

Este documento describe todas las integraciones externas y servicios utilizados en el proyecto DogmaCode.

## EmailJS - Servicio de Emails

### Configuración

**Archivo**: `src/services/emailService.ts`  
**Propósito**: Envío de emails desde formularios de contacto sin backend

### Setup Inicial

1. **Crear cuenta en EmailJS**: https://www.emailjs.com/
2. **Configurar servicio de email** (Gmail, Outlook, etc.)
3. **Crear template de email**
4. **Obtener credenciales**

### Variables de Entorno

```env
# .env.local
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

### Implementación

```typescript
// src/services/emailService.ts
import emailjs from '@emailjs/browser';

interface EmailData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  service?: string;
  company?: string;
}

export const sendEmail = async (data: EmailData): Promise<boolean> => {
  try {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      throw new Error('EmailJS configuration is missing');
    }

    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone || 'No proporcionado',
      message: data.message,
      service: data.service || 'Consulta general',
      company: data.company || 'No especificada',
      to_name: 'DogmaCode',
      reply_to: data.email,
    };

    const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);

    console.log('Email sent successfully:', response);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

// Función específica para emprendedores
export const sendEmprendedorEmail = async (
  data: EmailData & {
    budget: string;
    timeline: string;
    projectType: string;
  },
): Promise<boolean> => {
  // Implementación específica para emprendedores
  const templateParams = {
    ...data,
    template_type: 'emprendedor',
    budget: data.budget,
    timeline: data.timeline,
    project_type: data.projectType,
  };

  return sendEmail(templateParams);
};
```

### Template de Email

```html
<!-- EmailJS Template -->
<h2>Nuevo contacto desde DogmaCode</h2>

<p><strong>Nombre:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Teléfono:</strong> {{phone}}</p>
<p><strong>Empresa:</strong> {{company}}</p>
<p><strong>Servicio de interés:</strong> {{service}}</p>

<h3>Mensaje:</h3>
<p>{{message}}</p>

<hr />
<p><em>Este email fue enviado desde el formulario de contacto de dogmacode.com</em></p>
```

### Uso en Componentes

```typescript
// Ejemplo de uso en Contacto.tsx
import { sendEmail } from '../services/emailService';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const success = await sendEmail(formData);

    if (success) {
      setSubmitStatus('success');
      setFormData(initialFormData); // Reset form

      // Track event
      trackEvent('form_submit', 'contact', 'success');
    } else {
      setSubmitStatus('error');
      trackEvent('form_submit', 'contact', 'error');
    }
  } catch (error) {
    setSubmitStatus('error');
    console.error('Form submission error:', error);
  } finally {
    setIsSubmitting(false);
  }
};
```

### Troubleshooting

**Errores Comunes**:

1. **CORS Error**: Verificar dominio en EmailJS dashboard
2. **Template not found**: Comprobar Template ID
3. **Service not found**: Verificar Service ID
4. **Rate limiting**: EmailJS tiene límites de envío

Ver [TROUBLESHOOTING_EMAIL.md](../TROUBLESHOOTING_EMAIL.md) para más detalles.

---

## Google Analytics

### Configuración

**Archivo**: `src/utils/analytics.ts`  
**Propósito**: Tracking de usuarios y análisis de comportamiento

### Setup

```typescript
// src/utils/analytics.ts
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

// Initialize Google Analytics
export const initGA = (trackingId: string) => {
  // Load gtag script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
  document.head.appendChild(script);

  // Configure gtag
  window.gtag =
    window.gtag ||
    function () {
      (window.gtag as any).dataLayer = (window.gtag as any).dataLayer || [];
      (window.gtag as any).dataLayer.push(arguments);
    };

  gtag('js', new Date());
  gtag('config', trackingId, {
    page_title: document.title,
    page_location: window.location.href,
  });
};

// Track page views
export const trackPageView = (page: string, title?: string) => {
  if (typeof gtag !== 'undefined') {
    gtag('config', import.meta.env.VITE_GA_TRACKING_ID, {
      page_title: title || document.title,
      page_location: window.location.href,
      page_path: page,
    });
  }
};

// Track custom events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof gtag !== 'undefined') {
    gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Track form submissions
export const trackFormSubmission = (formName: string, success: boolean) => {
  trackEvent(success ? 'form_submit_success' : 'form_submit_error', 'form', formName);
};

// Track CTA clicks
export const trackCTAClick = (ctaName: string, location: string) => {
  trackEvent('cta_click', 'engagement', `${ctaName}_${location}`);
};

// Track downloads
export const trackDownload = (fileName: string, fileType: string) => {
  trackEvent('download', 'engagement', `${fileName}.${fileType}`);
};
```

### Variables de Entorno

```env
# .env.local
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

### Implementación en App.tsx

```typescript
// App.tsx
import { initGA } from './utils/analytics';

function App() {
  useEffect(() => {
    const trackingId = import.meta.env.VITE_GA_TRACKING_ID;
    if (trackingId) {
      initGA(trackingId);
    }
  }, []);

  return (
    // App content
  );
}
```

### Uso en Páginas

```typescript
// Ejemplo en Home.tsx
import { trackPageView } from '../utils/analytics';

const Home: React.FC = () => {
  useEffect(() => {
    trackPageView('/', 'Inicio - DogmaCode');
  }, []);

  return (
    // Page content
  );
};
```

### Eventos Personalizados

```typescript
// Tracking de interacciones específicas
const handleServiceClick = (serviceName: string) => {
  trackEvent('service_click', 'services', serviceName);
  // Lógica adicional
};

const handlePortfolioView = (projectName: string) => {
  trackEvent('portfolio_view', 'portfolio', projectName);
};

const handlePlanSelection = (planName: string) => {
  trackEvent('plan_selection', 'pricing', planName);
};
```

---

## Formspree (Alternativo)

### Configuración

**Propósito**: Alternativa a EmailJS para formularios

### Setup

```typescript
// src/services/formspreeService.ts
interface FormspreeData {
  name: string;
  email: string;
  message: string;
  _subject?: string;
  _replyto?: string;
}

export const sendFormspreeEmail = async (data: FormspreeData): Promise<boolean> => {
  try {
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      throw new Error('Formspree endpoint not configured');
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        _subject: data._subject || 'Nuevo contacto desde DogmaCode',
        _replyto: data.email,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Formspree error:', error);
    return false;
  }
};
```

### Variables de Entorno

```env
# .env.local
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

---

## WhatsApp Business API

### Configuración

**Archivo**: `src/components/sections/WhatsAppButton.tsx`  
**Propósito**: Contacto directo via WhatsApp

### Implementación

```typescript
interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
  className?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = "+1234567890",
  message = "Hola! Me interesa conocer más sobre sus servicios.",
  className = ""
}) => {
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;

    // Track event
    trackEvent('whatsapp_click', 'contact', 'floating_button');

    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className={`fixed bottom-4 right-4 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 ${className}`}
      aria-label="Contactar por WhatsApp"
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        {/* WhatsApp icon SVG path */}
      </svg>
    </button>
  );
};
```

### Mensajes Predefinidos

```typescript
const whatsappMessages = {
  general: "Hola! Me interesa conocer más sobre sus servicios.",
  emprendedor: "Hola! Soy emprendedor y me interesa el plan especial que ofrecen.",
  cotizacion: "Hola! Me gustaría recibir una cotización para mi proyecto web.",
  soporte: "Hola! Necesito ayuda con un proyecto existente.",
};

// Uso dinámico
<WhatsAppButton
  message={whatsappMessages.emprendedor}
  phoneNumber="+1234567890"
/>
```

---

## Integración con Netlify

### Configuración de Despliegue

**Archivo**: `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[context.production.environment]
  VITE_GA_TRACKING_ID = "G-XXXXXXXXXX"

[context.deploy-preview.environment]
  VITE_GA_TRACKING_ID = "G-XXXXXXXXXX"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### Variables de Entorno en Netlify

```bash
# En Netlify Dashboard > Site Settings > Environment Variables
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

---

## SEO y Meta Tags

### Configuración Base

```typescript
// src/components/SEO.tsx
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = "desarrollo web, react, typescript, tailwind css",
  image = "/images/og-image.jpg",
  url = window.location.href,
  type = "website"
}) => {
  const siteTitle = `${title} | DogmaCode - Desarrollo Web Profesional`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="DogmaCode" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Additional Meta */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="DogmaCode" />
      <meta name="language" content="es" />
    </Helmet>
  );
};

export default SEO;
```

### Schema.org Structured Data

```typescript
// src/utils/structuredData.ts
export const generateOrganizationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DogmaCode',
    description:
      'Empresa de desarrollo web profesional especializada en soluciones para emprendedores y startups',
    url: 'https://dogmacode.com',
    logo: 'https://dogmacode.com/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1234567890',
      contactType: 'customer service',
      availableLanguage: ['Spanish', 'English'],
    },
    sameAs: [
      'https://linkedin.com/company/dogmacode',
      'https://twitter.com/dogmacode',
      'https://facebook.com/dogmacode',
    ],
  };
};

export const generateServiceSchema = (service: any) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: 'DogmaCode',
    },
    category: 'Web Development',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Web Development Services',
      itemListElement: service.features.map((feature: string) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: feature,
        },
      })),
    },
  };
};
```

---

## Monitoreo y Analytics

### Performance Monitoring

```typescript
// src/utils/performance.ts
export const measurePerformance = () => {
  if ('performance' in window) {
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType(
        'navigation',
      )[0] as PerformanceNavigationTiming;

      const metrics = {
        domContentLoaded:
          navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
        totalTime: navigation.loadEventEnd - navigation.navigationStart,
      };

      // Send to analytics
      trackEvent('performance', 'timing', 'page_load', metrics.totalTime);
    });
  }
};

// Web Vitals
export const trackWebVitals = () => {
  import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
    getCLS((metric) => trackEvent('web_vitals', 'CLS', metric.name, metric.value));
    getFID((metric) => trackEvent('web_vitals', 'FID', metric.name, metric.value));
    getFCP((metric) => trackEvent('web_vitals', 'FCP', metric.name, metric.value));
    getLCP((metric) => trackEvent('web_vitals', 'LCP', metric.name, metric.value));
    getTTFB((metric) => trackEvent('web_vitals', 'TTFB', metric.name, metric.value));
  });
};
```

### Error Tracking

```typescript
// src/utils/errorTracking.ts
export const initErrorTracking = () => {
  window.addEventListener('error', (event) => {
    trackEvent('javascript_error', 'error', event.error?.message || 'Unknown error');
  });

  window.addEventListener('unhandledrejection', (event) => {
    trackEvent(
      'promise_rejection',
      'error',
      event.reason?.toString() || 'Unhandled promise rejection',
    );
  });
};

// React Error Boundary integration
export const trackReactError = (error: Error, errorInfo: any) => {
  trackEvent('react_error', 'error', error.message);
  console.error('React Error:', error, errorInfo);
};
```

---

## Configuración de Desarrollo vs Producción

### Environment Variables

```typescript
// src/config/env.ts
export const config = {
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,

  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  },

  analytics: {
    gaTrackingId: import.meta.env.VITE_GA_TRACKING_ID,
    enableTracking: import.meta.env.PROD, // Solo en producción
  },

  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.dogmacode.com',
    timeout: 10000,
  },

  features: {
    enableWhatsApp: true,
    enableLiveChat: import.meta.env.PROD,
    enableAnalytics: import.meta.env.PROD,
  },
};
```

### Service Factory

```typescript
// src/services/serviceFactory.ts
import { config } from '../config/env';

export const createEmailService = () => {
  if (config.isDevelopment) {
    // Mock service for development
    return {
      sendEmail: async (data: any) => {
        console.log('Development: Email would be sent:', data);
        return true;
      },
    };
  }

  return {
    sendEmail: require('./emailService').sendEmail,
  };
};

export const createAnalyticsService = () => {
  if (!config.analytics.enableTracking) {
    return {
      trackEvent: () => {},
      trackPageView: () => {},
    };
  }

  return require('../utils/analytics');
};
```

Esta documentación proporciona una guía completa de todos los servicios externos utilizados en el proyecto, sus configuraciones, implementaciones y mejores prácticas para su uso y mantenimiento.
