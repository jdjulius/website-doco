# Documentación de Componentes

## 📋 Organización de Componentes

> **Nota**: Para un análisis detallado de qué componentes se utilizan y cuáles no, consulta la [documentación organizada de secciones](./sections/).

### Estructura Organizacional

- **[Componentes Utilizados](./sections/used/)**: 32 componentes activos en el proyecto
- **[Componentes No Utilizados](./sections/unused/)**: 4 componentes existentes pero no importados
- **[Análisis Completo](./sections/)**: Estadísticas, métricas y recomendaciones

## Arquitectura de Componentes

### Jerarquía de Componentes Activos

```
App
├── Navigation
├── Routes
│   ├── Home (14 componentes)
│   │   ├── HeroSection
│   │   ├── SobreNosotros
│   │   ├── Beneficios
│   │   ├── NuestroProceso
│   │   ├── Partners
│   │   ├── Tecnologias
│   │   ├── NuestroImpacto
│   │   ├── Servicios
│   │   ├── Planes
│   │   ├── Portafolio
│   │   ├── Contacto
│   │   ├── WhyWorkingWithUs
│   │   ├── CaracteristicasPaginasWeb
│   │   └── PortfolioShowcase
│   ├── NosotrosPage (8 componentes)
│   │   ├── SobreNosotrosBanner
│   │   ├── MisionVision
│   │   ├── MarketingADN
│   │   ├── MarketingADN2
│   │   ├── NuestroProceso
│   │   ├── Testimonios
│   │   ├── TestimoniosCompactos
│   │   └── CTAContacto
│   ├── TecnologiaPage (10 componentes)
│   ├── EmprendedoresPage (5 componentes)
│   ├── ContactoPage (2 componentes)
│   ├── PortafolioPage (1 componente)
│   └── PlanesPage (1 componente)
├── Footer
└── WhatsAppButton
```

## Estadísticas de Uso

- **Total de componentes**: 39
- **Componentes activos**: 32 (82%)
- **Componentes no utilizados**: 4 (10%)
- **Componentes más reutilizados**: Contacto.tsx (3 páginas)

## Componentes de Navegación

### Navigation.tsx

**Ubicación**: `src/components/sections/Navigation.tsx`

**Propósito**: Barra de navegación principal responsive con menú móvil.

**Características**:

- Navegación responsive con menú hamburguesa
- Scroll effect que cambia la apariencia
- Indicador de página activa
- Animaciones suaves
- Logo clickeable que lleva al inicio

**Props**: No recibe props (usa React Router hooks)

**Estado Local**:

```typescript
const [isMenuOpen, setIsMenuOpen] = useState(false);
const [scrolled, setScrolled] = useState(false);
```

**Hooks Utilizados**:

- `useLocation()`: Para detectar página activa
- `useEffect()`: Para manejar scroll listener

**Ejemplo de Uso**:

```typescript
import Navigation from './components/sections/Navigation';

// Se usa en App.tsx
<Navigation />
```

**Estilos Destacados**:

- Background con blur effect
- Transiciones suaves con Tailwind
- Hover effects con gradientes
- Mobile-first responsive design

## Componentes de Layout

### Footer.tsx

**Ubicación**: `src/components/sections/Footer.tsx`

**Propósito**: Pie de página con información de contacto y enlaces.

**Características**:

- Información de contacto
- Enlaces a redes sociales
- Navegación secundaria
- Copyright y políticas

### WhatsAppButton.tsx

**Ubicación**: `src/components/sections/WhatsAppButton.tsx`

**Propósito**: Botón flotante de WhatsApp para contacto directo.

**Características**:

- Posición fixed en la esquina
- Animación de entrada
- Enlace directo a WhatsApp Business
- Responsive behavior

**Props**:

```typescript
interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}
```

## Componentes de Hero/Banner

### HeroSection.tsx

**Ubicación**: `src/components/sections/HeroSection.tsx`

**Propósito**: Sección principal de la página de inicio.

**Características**:

- Texto principal con call-to-action
- Animaciones de entrada
- Background gradiente
- Botones de acción principales

### HeroBannerEmprendedores.tsx

**Ubicación**: `src/components/sections/HeroBannerEmprendedores.tsx`

**Propósito**: Hero específico para la página de emprendedores.

**Características**:

- Mensaje dirigido a emprendedores
- Ilustraciones específicas
- CTAs personalizados

### SobreNosotrosBanner.tsx

**Ubicación**: `src/components/sections/SobreNosotrosBanner.tsx`

**Propósito**: Banner de la página "Sobre Nosotros".

**Características**:

- Información corporativa
- Valores de la empresa
- Equipo y experiencia

## Componentes de Contenido

### Servicios.tsx

**Ubicación**: `src/components/sections/Servicios.tsx`

**Propósito**: Muestra los servicios principales de la empresa.

**Estructura**:

```typescript
interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const services: Service[] = [
  // Array de servicios
];
```

**Características**:

- Grid responsive de servicios
- Iconos personalizados
- Animaciones on scroll
- Hover effects

### NuestropProceso.tsx

**Ubicación**: `src/components/sections/NuestroProceso.tsx`

**Propósito**: Explica el proceso de trabajo de la empresa.

**Características**:

- Timeline visual
- Pasos numerados
- Descripciones detalladas
- Animaciones secuenciales

### Portafolio.tsx

**Ubicación**: `src/components/sections/Portafolio.tsx`

**Propósito**: Galería de proyectos realizados.

**Estructura**:

```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  url?: string;
}
```

**Características**:

- Filtros por categoría
- Lazy loading de imágenes
- Modal de detalles
- Links externos

### PortfolioShowcase.tsx

**Ubicación**: `src/components/sections/PortfolioShowcase.tsx`

**Propósito**: Versión extendida del portafolio para página dedicada.

**Características**:

- Más proyectos
- Filtros avanzados
- Búsqueda
- Paginación

## Componentes de Testimonios

### Testimonios.tsx

**Ubicación**: `src/components/sections/Testimonios.tsx`

**Propósito**: Muestra testimonios de clientes.

**Estructura**:

```typescript
interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  content: string;
  avatar?: string;
  rating: number;
}
```

**Características**:

- Carousel/slider
- Autoplay opcional
- Rating con estrellas
- Responsive cards

### TestimoniosCompactos.tsx

**Ubicación**: `src/components/sections/TestimoniosCompactos.tsx`

**Propósito**: Versión compacta de testimonios.

**Características**:

- Menos espacio vertical
- Testimonios destacados
- Animaciones sutiles

### TestimoniosEmprendedores.tsx

**Ubicación**: `src/components/sections/TestimoniosEmprendedores.tsx`

**Propósito**: Testimonios específicos de emprendedores.

**Características**:

- Casos de éxito
- Métricas de resultados
- Historias inspiradoras

## Componentes de Contacto

### Contacto.tsx

**Ubicación**: `src/components/sections/Contacto.tsx`

**Propósito**: Formulario de contacto principal.

**Props**:

```typescript
interface ContactoProps {
  variant?: 'default' | 'compact' | 'inline';
  showTitle?: boolean;
  className?: string;
}
```

**Estado**:

```typescript
interface FormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  service?: string;
}

const [formData, setFormData] = useState<FormData>({});
const [isSubmitting, setIsSubmitting] = useState(false);
const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
```

**Características**:

- Validación en tiempo real
- Integración con EmailJS
- Estados de carga y éxito
- Mensajes de error amigables

### ContactoBanner.tsx

**Ubicación**: `src/components/sections/ContactoBanner.tsx`

**Propósito**: Banner de call-to-action para contacto.

**Características**:

- Diseño atractivo
- Múltiples CTAs
- Información de contacto

### ContactoEmprendedores.tsx

**Ubicación**: `src/components/sections/ContactoEmprendedores.tsx`

**Propósito**: Formulario específico para emprendedores.

**Características**:

- Campos adicionales (presupuesto, timeline)
- Opciones de servicios específicos
- Mensaje personalizado

### CTAContacto.tsx

**Ubicación**: `src/components/sections/CTAContacto.tsx`

**Propósito**: Call-to-action compacto para contacto.

**Características**:

- Diseño minimalista
- Botón prominente
- Mensaje persuasivo

## Componentes de Planes

### Planes.tsx

**Ubicación**: `src/components/sections/Planes.tsx`

**Propósito**: Muestra los planes de servicios disponibles.

**Estructura**:

```typescript
interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaText: string;
}
```

**Características**:

- Cards de planes responsive
- Plan destacado
- Comparación de características
- Botones de selección

### PlanEmprendedores.tsx

**Ubicación**: `src/components/sections/PlanEmprendedores.tsx`

**Propósito**: Plan específico para emprendedores.

**Características**:

- Precio especial
- Servicios incluidos
- Valor agregado
- Garantías

## Componentes de Información

### Beneficios.tsx

**Ubicación**: `src/components/sections/Beneficios.tsx`

**Propósito**: Lista los beneficios de trabajar con la empresa.

**Estructura**:

```typescript
interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}
```

### BeneficiosEmprendedores.tsx

**Ubicación**: `src/components/sections/BeneficiosEmprendedores.tsx`

**Propósito**: Beneficios específicos para emprendedores.

### PorQueTrabajarConNosotros.tsx / WhyWorkingWithUs.tsx

**Ubicación**: `src/components/sections/PorQueTrabajarConNosotros.tsx`

**Propósito**: Razones para elegir la empresa.

**Características**:

- Estadísticas destacadas
- Diferenciadores
- Pruebas sociales

### MisionVision.tsx

**Ubicación**: `src/components/sections/MisionVision.tsx`

**Propósito**: Misión, visión y valores de la empresa.

**Características**:

- Layout en cards
- Iconografía corporativa
- Texto inspiracional

### NuestroImpacto.tsx

**Ubicación**: `src/components/sections/NuestroImpacto.tsx`

**Propósito**: Métricas y casos de éxito.

**Características**:

- Contadores animados
- Estadísticas destacadas
- Casos de uso

## Componentes de Tecnología

### Tecnologias.tsx / TecnologiasNew.tsx

**Ubicación**: `src/components/sections/Tecnologias.tsx`

**Propósito**: Muestra las tecnologías utilizadas.

**Estructura**:

```typescript
interface Technology {
  name: string;
  icon: string;
  category: string;
  description?: string;
}
```

**Características**:

- Grid de tecnologías
- Categorización
- Tooltips informativos
- Animaciones hover

### TechnologyAtScale.tsx

**Ubicación**: `src/components/sections/TechnologyAtScale.tsx`

**Propósito**: Enfoque en escalabilidad tecnológica.

### OnePlatformSection.tsx

**Ubicación**: `src/components/sections/OnePlatformSection.tsx`

**Propósito**: Presenta la plataforma unificada.

### PerformLineUnequaled.tsx

**Ubicación**: `src/components/sections/PerformLineUnequaled.tsx`

**Propósito**: Destaca el rendimiento superior.

## Componentes Especializados

### CaracteristicasPaginasWeb.tsx

**Ubicación**: `src/components/sections/CaracteristicasPaginasWeb.tsx`

**Propósito**: Características de las páginas web desarrolladas.

### PaginasWebTodoIncluido.tsx

**Ubicación**: `src/components/sections/PaginasWebTodoIncluido.tsx`

**Propósito**: Paquete completo de desarrollo web.

### Soporte.tsx

**Ubicación**: `src/components/sections/Soporte.tsx`

**Propósito**: Información sobre soporte técnico.

**Características**:

- Canales de soporte
- Horarios de atención
- FAQs comunes
- Formulario de tickets

### Partners.tsx

**Ubicación**: `src/components/sections/Partners.tsx`

**Propósito**: Muestra socios y colaboradores.

**Características**:

- Logos de partners
- Scroll horizontal
- Links externos

## Componentes de Marketing

### MarketingADN.tsx / MarketingADN2.tsx

**Ubicación**: `src/components/sections/MarketingADN.tsx`

**Propósito**: Servicios de marketing digital.

### MarketingCompliance.tsx

**Ubicación**: `src/components/sections/MarketingCompliance.tsx`

**Propósito**: Cumplimiento en marketing digital.

### CentralizedRuleRepository.tsx

**Ubicación**: `src/components/sections/CentralizedRuleRepository.tsx`

**Propósito**: Repositorio centralizado de reglas.

## Patrones de Uso Común

### Estructura Base de Componente

```typescript
import type React from 'react';
import { useState, useEffect } from 'react';

interface ComponentProps {
  // Props tipadas
}

const Component: React.FC<ComponentProps> = (props) => {
  // Estado local
  // Efectos
  // Handlers
  // Render

  return (
    <section className="component-section">
      {/* JSX */}
    </section>
  );
};

export default Component;
```

### Animaciones Comunes

```typescript
// Fade in on scroll
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => setIsVisible(entry.isIntersecting),
    { threshold: 0.1 }
  );

  if (ref.current) observer.observe(ref.current);

  return () => observer.disconnect();
}, []);

// CSS classes
className={`transition-all duration-1000 ${
  isVisible
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-10'
}`}
```

### Responsive Patterns

```typescript
// Responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Responsive text
<h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">

// Responsive spacing
<section className="py-8 md:py-12 lg:py-16">

// Responsive layout
<div className="flex flex-col lg:flex-row items-center gap-8">
```

## Mejores Prácticas

### Optimización

1. **Lazy Loading**: Usar `React.lazy()` para componentes grandes
2. **Memoización**: `React.memo()` para componentes pesados
3. **Code Splitting**: Separar por rutas
4. **Image Optimization**: Lazy loading y responsive images

### Accesibilidad

1. **Semantic HTML**: Usar elementos semánticos
2. **ARIA Labels**: Para elementos interactivos
3. **Keyboard Navigation**: Soporte completo
4. **Color Contrast**: Cumplir estándares WCAG

### Mantenibilidad

1. **Props Tipadas**: Siempre usar TypeScript
2. **Documentación**: Comentarios JSDoc
3. **Tests**: Unit tests para lógica compleja
4. **Storybook**: Para documentar componentes visuales

## Convenciones de Nombres

### Archivos

- Componentes: `PascalCase.tsx`
- Hooks: `use[Name].ts`
- Utilities: `camelCase.ts`
- Types: `types.ts` o `[Component].types.ts`

### Componentes

- Props interface: `[ComponentName]Props`
- State types: `[ComponentName]State`
- Event handlers: `handle[Action]`
- Boolean props: `is[State]`, `has[Feature]`, `show[Element]`

### CSS Classes

- Componentes: `component-name`
- Estados: `is-active`, `has-error`
- Modificadores: `component--modifier`

## Testing de Componentes

### Test Template

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Component from '../Component';

const ComponentWithRouter = (props) => (
  <BrowserRouter>
    <Component {...props} />
  </BrowserRouter>
);

describe('Component', () => {
  it('renders correctly', () => {
    render(<ComponentWithRouter />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('handles user interaction', () => {
    const mockHandler = jest.fn();
    render(<ComponentWithRouter onAction={mockHandler} />);

    fireEvent.click(screen.getByRole('button'));
    expect(mockHandler).toHaveBeenCalled();
  });
});
```

Esta documentación proporciona una guía completa de todos los componentes del proyecto, sus responsabilidades, patrones de uso y mejores prácticas para su desarrollo y mantenimiento.
