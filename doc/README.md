# Documentación del Proyecto DogmaCode

## Índice

1. [Introducción](#introducción)
2. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
3. [Framework y Tecnologías](#framework-y-tecnologías)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Configuración y Setup](#configuración-y-setup)
6. [Guía de Desarrollo](#guía-de-desarrollo)
7. [Componentes](#componentes)
8. [Páginas](#páginas)
9. [Servicios](#servicios)
10. [Despliegue](#despliegue)

---

## Introducción

DogmaCode es un sitio web corporativo moderno desarrollado con React y TypeScript, diseñado para una empresa de desarrollo web que se especializa en soluciones para emprendedores y startups. El proyecto utiliza tecnologías modernas y mejores prácticas de desarrollo frontend.

### Propósito

- Mostrar los servicios de la empresa DogmaCode
- Presentar el portafolio de proyectos
- Proporcionar planes de servicios para diferentes tipos de clientes
- Facilitar el contacto con clientes potenciales
- Ofrecer información sobre tecnologías utilizadas

### Público Objetivo

- Emprendedores que buscan desarrollo web
- Startups que necesitan presencia digital
- Empresas que requieren soluciones web personalizadas

---

## Arquitectura del Proyecto

### Patrón de Arquitectura

El proyecto sigue una **arquitectura basada en componentes** con las siguientes características:

- **SPA (Single Page Application)**: Utiliza React Router para navegación del lado del cliente
- **Modularidad**: Componentes reutilizables y separación de responsabilidades
- **Responsive Design**: Diseño adaptativo usando Tailwind CSS
- **Type Safety**: TypeScript para tipado estático y mejor mantenibilidad

### Flujo de Datos

```
Usuario → Router → Página → Componentes → Servicios → APIs Externas
```

### Principios de Diseño

- **Mobile First**: Diseño responsive que prioriza dispositivos móviles
- **Performance**: Optimización de carga y rendering
- **SEO Friendly**: Estructura semántica y metadatos optimizados
- **Accesibilidad**: Implementación de mejores prácticas de a11y

---

## Framework y Tecnologías

### Core Technologies

#### React 18

- **Versión**: 18.3.1
- **Características utilizadas**:
  - Functional Components con Hooks
  - useState y useEffect para manejo de estado
  - useLocation para routing
  - Concurrent Features para mejor performance

#### TypeScript

- **Versión**: 5.6.3
- **Beneficios**:
  - Tipado estático para prevenir errores
  - IntelliSense mejorado
  - Refactoring seguro
  - Mejor documentación del código

#### Vite

- **Versión**: 6.3.5
- **Ventajas**:
  - Hot Module Replacement (HMR) ultra rápido
  - Build optimizado con Rollup
  - Soporte nativo para TypeScript
  - Configuración mínima

### Styling & UI

#### Tailwind CSS

- **Versión**: 3.4.17
- **Plugins adicionales**:
  - `tailwindcss-animate`: Animaciones CSS
  - `autoprefixer`: Compatibilidad cross-browser
- **Configuración personalizada**:
  - Colores de marca personalizados
  - Breakpoints responsivos
  - Utilidades extendidas

#### PostCSS

- **Versión**: 8.5.3
- **Uso**: Procesamiento de CSS y optimización

### Routing & Navigation

#### React Router DOM

- **Versión**: 7.6.3
- **Implementación**:
  - BrowserRouter para navegación SPA
  - Routes y Route para definición de rutas
  - Link para navegación interna
  - useLocation para estado de navegación

### Servicios Externos

#### EmailJS

- **Versión**: 4.4.1
- **Propósito**: Envío de emails desde el formulario de contacto
- **Configuración**: Integración con Gmail/SMTP

#### Google Analytics

- **Librería**: gtag 1.0.1
- **Uso**: Tracking de usuarios y análisis de comportamiento

### Development Tools

#### Biome

- **Versión**: 1.9.4
- **Funciones**:
  - Linting de código
  - Formateo automático
  - Reemplazo de ESLint + Prettier

#### ESLint & Prettier

- **ESLint**: 9.27.0 con configuraciones para React y TypeScript
- **Prettier**: 3.5.3 para formateo de código consistente

---

## Estructura del Proyecto

```
website-Qualyzer/
├── public/                     # Archivos estáticos
│   ├── _redirects             # Configuración de redirects para Netlify
│   ├── web.config            # Configuración para IIS
│   └── portafolio/           # Imágenes del portafolio
├── src/                       # Código fuente
│   ├── components/           # Componentes reutilizables
│   │   └── sections/        # Componentes de secciones
│   ├── pages/               # Páginas de la aplicación
│   ├── services/            # Servicios y utilidades
│   ├── utils/               # Funciones de utilidad
│   ├── App.tsx              # Componente principal
│   ├── main.tsx             # Punto de entrada
│   └── index.css            # Estilos globales
├── doc/                      # Documentación del proyecto
├── docs/                     # Documentación adicional
├── output/                   # Archivos de salida
├── prompt/                   # Prompts y documentación
├── biome.json               # Configuración de Biome
├── package.json             # Dependencias y scripts
├── tailwind.config.js       # Configuración de Tailwind
├── tsconfig.json           # Configuración de TypeScript
├── vite.config.ts          # Configuración de Vite
├── postcss.config.js       # Configuración de PostCSS
└── netlify.toml            # Configuración de Netlify
```

### Descripción de Directorios

#### `/src/components/sections/`

Contiene componentes reutilizables organizados por funcionalidad:

- **Navigation**: Barra de navegación principal
- **Footer**: Pie de página
- **HeroSection**: Sección principal de cada página
- **Contacto**: Formularios de contacto
- **Testimonios**: Sección de testimonios
- **Servicios**: Presentación de servicios
- **Portafolio**: Galería de proyectos

#### `/src/pages/`

Páginas principales de la aplicación:

- **Home**: Página de inicio
- **NosotrosPage**: Sobre la empresa
- **PortafolioPage**: Galería de proyectos
- **PlanesPage**: Planes de servicios
- **ContactoPage**: Formulario de contacto
- **EmprendedoresPage**: Servicios para emprendedores

#### `/src/services/`

Servicios para integración con APIs externas:

- **emailService.ts**: Configuración de EmailJS

#### `/src/utils/`

Utilidades y funciones auxiliares:

- **analytics.ts**: Configuración de Google Analytics

---

## Configuración y Setup

Ver [setup.md](./setup.md) para instrucciones detalladas de instalación y configuración.

---

## Guía de Desarrollo

Ver [development.md](./development.md) para guías de desarrollo, patrones de código y mejores prácticas.

---

## Componentes

Ver [components.md](./components.md) para documentación detallada de todos los componentes.

---

## Páginas

Ver [pages.md](./pages.md) para documentación de todas las páginas y sus funcionalidades.

---

## Servicios

Ver [services.md](./services.md) para documentación de servicios externos y configuraciones.

---

## Despliegue

Ver [deployment.md](./deployment.md) para instrucciones de despliegue en diferentes plataformas.
