# Documentación de Páginas

## Arquitectura de Páginas

El proyecto utiliza React Router para la navegación del lado del cliente. Cada página es un componente independiente que combina múltiples secciones para crear una experiencia completa.

### Estructura de Routing

```typescript
// App.tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/nosotros" element={<NosotrosPage />} />
  <Route path="/tecnologia" element={<TecnologiaPage />} />
  <Route path="/portafolio" element={<PortafolioPage />} />
  <Route path="/planes" element={<PlanesPage />} />
  <Route path="/emprendedores" element={<EmprendedoresPage />} />
  <Route path="/contacto" element={<ContactoPage />} />
  <Route path="/soporte" element={<SoportePage />} />
  <Route path="/terminos" element={<TerminosPage />} />
  <Route path="/privacidad" element={<PrivacidadPage />} />
  <Route path="/cookies" element={<CookiesPage />} />
</Routes>
```

## Páginas Principales

### Home.tsx (Página de Inicio)

**Ubicación**: `src/pages/Home.tsx`  
**Ruta**: `/`

**Propósito**: Página principal que presenta la empresa y sus servicios de manera atractiva.

**Secciones Incluidas**:

1. **HeroSection** - Presentación principal con CTA
2. **Servicios** - Servicios principales ofrecidos
3. **NuestropProceso** - Metodología de trabajo
4. **Beneficios** - Ventajas de trabajar con DogmaCode
5. **Portafolio** - Muestra de proyectos (versión compacta)
6. **Testimonios** - Opiniones de clientes
7. **Tecnologias** - Stack tecnológico
8. **CTAContacto** - Call-to-action final

**Características**:

- Scroll suave entre secciones
- Animaciones on-scroll
- SEO optimizado
- Responsive design completo

**Estructura del Componente**:

```typescript
const Home: React.FC = () => {
  useEffect(() => {
    // Google Analytics tracking
    if (typeof gtag !== 'undefined') {
      gtag('config', 'G-XXXXXXXXXX', {
        page_title: 'Inicio - DogmaCode',
        page_location: window.location.href,
      });
    }
  }, []);

  return (
    <div className="min-h-screen">
      <HeroSection />
      <section id="servicios">
        <Servicios />
      </section>
      <section id="nuestro-proceso">
        <NuestropProceso />
      </section>
      {/* Más secciones... */}
    </div>
  );
};
```

**IDs de Sección para Navegación**:

- `#inicio` - HeroSection
- `#servicios` - Servicios
- `#nuestro-proceso` - NuestropProceso
- `#portafolio` - Portafolio
- `#testimonios` - Testimonios
- `#contacto` - Contacto

---

### NosotrosPage.tsx (Sobre Nosotros)

**Ubicación**: `src/pages/NosotrosPage.tsx`  
**Ruta**: `/nosotros`

**Propósito**: Presenta información detallada sobre la empresa, equipo y valores.

**Secciones Incluidas**:

1. **SobreNosotrosBanner** - Hero específico de la página
2. **MisionVision** - Misión, visión y valores
3. **NuestroImpacto** - Métricas y logros
4. **PorQueTrabajarConNosotros** - Diferenciadores
5. **Testimonios** - Casos de éxito
6. **CTAContacto** - Invitación a contactar

**Características**:

- Storytelling corporativo
- Métricas de impacto
- Casos de éxito destacados
- Propuesta de valor clara

---

### PortafolioPage.tsx (Portafolio)

**Ubicación**: `src/pages/PortafolioPage.tsx`  
**Ruta**: `/portafolio`

**Propósito**: Galería completa de proyectos realizados con filtros y detalles.

**Secciones Incluidas**:

1. **Hero específico** - Presentación del portafolio
2. **PortfolioShowcase** - Galería principal con filtros
3. **TestimoniosCompactos** - Testimonios relacionados
4. **CTAContacto** - Invitación a cotizar

**Características**:

- **Filtros por categoría**:

  - Sitios Web Corporativos
  - E-commerce
  - Aplicaciones Web
  - Landing Pages
  - Sistemas Personalizados

- **Información de cada proyecto**:

  ```typescript
  interface Project {
    id: string;
    title: string;
    description: string;
    category: string;
    image: string;
    technologies: string[];
    features: string[];
    url?: string;
    client?: string;
    completionDate?: string;
  }
  ```

- **Funcionalidades**:
  - Lazy loading de imágenes
  - Modal con detalles del proyecto
  - Links a sitios web (cuando disponibles)
  - Filtrado en tiempo real
  - Responsive grid layout

---

### PlanesPage.tsx (Planes de Servicios)

**Ubicación**: `src/pages/PlanesPage.tsx`  
**Ruta**: `/planes`

**Propósito**: Presenta los diferentes planes y paquetes de servicios disponibles.

**Secciones Incluidas**:

1. **Hero específico** - Introducción a los planes
2. **Planes** - Comparativa de planes principales
3. **CaracteristicasPaginasWeb** - Qué incluye cada plan
4. **PaginasWebTodoIncluido** - Servicios adicionales
5. **TestimoniosCompactos** - Casos de éxito por plan
6. **CTAContacto** - Solicitar cotización personalizada

**Planes Disponibles**:

```typescript
interface Plan {
  name: string;
  price: number;
  currency: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  ctaText: string;
}

const planes = [
  {
    name: 'Básico',
    price: 299,
    currency: 'USD',
    period: 'único pago',
    features: [
      'Hasta 5 páginas',
      'Diseño responsive',
      'Formulario de contacto',
      'SEO básico',
      '1 mes de soporte',
    ],
  },
  // Más planes...
];
```

---

### EmprendedoresPage.tsx (Para Emprendedores)

**Ubicación**: `src/pages/EmprendedoresPage.tsx`  
**Ruta**: `/emprendedores`

**Propósito**: Landing page específica para emprendedores con ofertas especiales.

**Secciones Incluidas**:

1. **HeroBannerEmprendedores** - Hero dirigido a emprendedores
2. **BeneficiosEmprendedores** - Beneficios específicos
3. **PlanEmprendedores** - Plan especial con descuento
4. **TestimoniosEmprendedores** - Casos de éxito de startups
5. **ContactoEmprendedores** - Formulario específico

**Características Especiales**:

- **Descuentos especiales** para startups
- **Planes de pago flexibles**
- **Servicios incluidos**:
  - Asesoría en estrategia digital
  - Optimización para conversión
  - Integración con herramientas de marketing
  - Soporte prioritario

**Público Objetivo**:

- Startups en etapa temprana
- Emprendedores individuales
- Nuevos negocios digitales
- Proyectos con presupuesto limitado

---

### ContactoPage.tsx (Contacto)

**Ubicación**: `src/pages/ContactoPage.tsx`  
**Ruta**: `/contacto`

**Propósito**: Página dedicada al contacto con múltiples opciones de comunicación.

**Secciones Incluidas**:

1. **Hero específico** - Invitación a contactar
2. **Contacto** - Formulario principal extendido
3. **Información de contacto** - Datos de la empresa
4. **Mapa/Ubicación** - Oficina física (si aplica)
5. **FAQs** - Preguntas frecuentes

**Formulario Extendido**:

```typescript
interface ExtendedContactForm {
  // Información básica
  name: string;
  email: string;
  phone: string;
  company?: string;

  // Detalles del proyecto
  projectType: string;
  budget: string;
  timeline: string;
  message: string;

  // Preferencias
  communicationPreference: 'email' | 'phone' | 'whatsapp';
  marketingConsent: boolean;
}
```

**Canales de Contacto**:

- Formulario web (principal)
- WhatsApp Business
- Email directo
- Teléfono
- Redes sociales

---

## Páginas de Información

### TecnologiaPage.tsx (Tecnología)

**Ubicación**: `src/pages/TecnologiaPage.tsx`  
**Ruta**: `/tecnologia`

**Propósito**: Presenta el stack tecnológico y capacidades técnicas.

**Secciones Incluidas**:

1. **Hero tecnológico**
2. **TecnologiasNew** - Stack completo
3. **TechnologyAtScale** - Escalabilidad
4. **OnePlatformSection** - Plataforma unificada
5. **PerformLineUnequaled** - Performance

**Tecnologías Destacadas**:

- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Python, PHP
- **Bases de Datos**: MySQL, PostgreSQL, MongoDB
- **Cloud**: AWS, Google Cloud, Azure
- **DevOps**: Docker, Kubernetes, CI/CD

---

### SoportePage.tsx (Soporte)

**Ubicación**: `src/pages/SoportePage.tsx`  
**Ruta**: `/soporte`

**Propósito**: Centro de ayuda y soporte técnico.

**Secciones Incluidas**:

1. **Soporte** - Información general
2. **FAQs** - Preguntas frecuentes
3. **Formulario de tickets**
4. **Recursos de ayuda**

**Tipos de Soporte**:

- Soporte técnico
- Consultas de facturación
- Solicitudes de cambios
- Reportes de bugs
- Consultas generales

---

## Páginas Legales

### TerminosPage.tsx (Términos y Condiciones)

**Ubicación**: `src/pages/TerminosPage.tsx`  
**Ruta**: `/terminos`

**Propósito**: Términos y condiciones de uso del sitio web y servicios.

**Secciones**:

- Aceptación de términos
- Descripción de servicios
- Derechos y obligaciones
- Limitaciones de responsabilidad
- Modificaciones
- Contacto legal

### PrivacidadPage.tsx (Política de Privacidad)

**Ubicación**: `src/pages/PrivacidadPage.tsx`  
**Ruta**: `/privacidad`

**Propósito**: Política de privacidad y manejo de datos personales.

**Contenido**:

- Recopilación de datos
- Uso de información
- Cookies y tracking
- Derechos del usuario
- Seguridad de datos
- Contacto para privacidad

### CookiesPage.tsx (Política de Cookies)

**Ubicación**: `src/pages/CookiesPage.tsx`  
**Ruta**: `/cookies`

**Propósito**: Información sobre el uso de cookies en el sitio.

**Tipos de Cookies**:

- Cookies esenciales
- Cookies de análisis (Google Analytics)
- Cookies de marketing
- Cookies de personalización

## Patrones Comunes en Páginas

### Estructura Base

```typescript
import React, { useEffect } from 'react';
import ComponentA from '../components/sections/ComponentA';
import ComponentB from '../components/sections/ComponentB';

const PageName: React.FC = () => {
  // Google Analytics tracking
  useEffect(() => {
    if (typeof gtag !== 'undefined') {
      gtag('config', 'G-XXXXXXXXXX', {
        page_title: 'Page Title - DogmaCode',
        page_location: window.location.href,
      });
    }
  }, []);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <ComponentA />
      <ComponentB />
    </div>
  );
};

export default PageName;
```

### SEO y Meta Tags

```typescript
import { Helmet } from 'react-helmet-async';

const PageWithSEO: React.FC = () => (
  <>
    <Helmet>
      <title>Page Title | DogmaCode</title>
      <meta name="description" content="Page description" />
      <meta property="og:title" content="Page Title" />
      <meta property="og:description" content="Page description" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://dogmacode.com/page" />
      <link rel="canonical" href="https://dogmacode.com/page" />
    </Helmet>
    {/* Page content */}
  </>
);
```

### Loading States

```typescript
const [isLoading, setIsLoading] = useState(true);

useEffect(() => {
  // Simulate loading time
  setTimeout(() => setIsLoading(false), 1000);
}, []);

if (isLoading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
    </div>
  );
}
```

### Error Boundaries

```typescript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Algo salió mal</h1>
            <p className="mt-4">Por favor, recarga la página</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
```

## Navegación y UX

### Scroll Behavior

- **Scroll suave** entre secciones en Home
- **Scroll to top** al cambiar de página
- **Progress indicator** en páginas largas
- **Sticky navigation** que se adapta al scroll

### Breadcrumbs

```typescript
const Breadcrumbs: React.FC<{ path: string }> = ({ path }) => {
  const pathSegments = path.split('/').filter(Boolean);

  return (
    <nav className="breadcrumbs">
      <Link to="/">Inicio</Link>
      {pathSegments.map((segment, index) => (
        <span key={index}>
          <span className="separator"> / </span>
          <Link to={`/${pathSegments.slice(0, index + 1).join('/')}`}>
            {segment.charAt(0).toUpperCase() + segment.slice(1)}
          </Link>
        </span>
      ))}
    </nav>
  );
};
```

### Page Transitions

```typescript
import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5
};

const AnimatedPage: React.FC = ({ children }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
  >
    {children}
  </motion.div>
);
```

## Performance y Optimización

### Lazy Loading de Páginas

```typescript
import { lazy, Suspense } from 'react';

const PortafolioPage = lazy(() => import('./pages/PortafolioPage'));
const PlanesPage = lazy(() => import('./pages/PlanesPage'));

// En App.tsx
<Suspense fallback={<PageLoader />}>
  <Routes>
    <Route path="/portafolio" element={<PortafolioPage />} />
    <Route path="/planes" element={<PlanesPage />} />
  </Routes>
</Suspense>
```

### Code Splitting por Ruta

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          home: ['./src/pages/Home.tsx'],
          portfolio: ['./src/pages/PortafolioPage.tsx'],
          plans: ['./src/pages/PlanesPage.tsx'],
        },
      },
    },
  },
});
```

### Preloading de Recursos

```typescript
useEffect(() => {
  // Preload critical images
  const criticalImages = ['/images/hero-bg.jpg', '/images/logo.svg'];

  criticalImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}, []);
```

## Analytics y Tracking

### Google Analytics

```typescript
// utils/analytics.ts
export const trackPageView = (page: string) => {
  if (typeof gtag !== 'undefined') {
    gtag('config', 'G-XXXXXXXXXX', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: page,
    });
  }
};

export const trackEvent = (action: string, category: string, label?: string) => {
  if (typeof gtag !== 'undefined') {
    gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
};
```

### Eventos Personalizados

```typescript
// Tracking de interacciones
const handleCTAClick = (ctaName: string) => {
  trackEvent('click', 'CTA', ctaName);
  // Lógica adicional
};

const handleFormSubmit = (formType: string) => {
  trackEvent('submit', 'Form', formType);
  // Envío del formulario
};
```

Esta documentación proporciona una guía completa de todas las páginas del proyecto, sus propósitos, componentes incluidos y patrones de implementación.
