# Guía de Desarrollo

## Estándares de Código

### Convenciones de Nomenclatura

#### Archivos y Directorios

- **Componentes**: PascalCase (`Navigation.tsx`, `HeroSection.tsx`)
- **Páginas**: PascalCase con sufijo "Page" (`HomePage.tsx`, `ContactoPage.tsx`)
- **Servicios**: camelCase (`emailService.ts`, `analytics.ts`)
- **Utilidades**: camelCase (`formatDate.ts`, `validateForm.ts`)
- **Directorios**: camelCase (`components/`, `pages/`, `services/`)

#### Variables y Funciones

```typescript
// Variables: camelCase
const userEmail = 'user@example.com';
const isFormValid = true;

// Funciones: camelCase con verbos descriptivos
const handleSubmit = () => {};
const validateEmail = (email: string) => {};
const scrollToTop = () => {};

// Constantes: UPPER_SNAKE_CASE
const API_ENDPOINTS = {
  CONTACT: '/api/contact',
  NEWSLETTER: '/api/newsletter',
};

// Componentes: PascalCase
const ContactForm: React.FC = () => {};
```

#### Props e Interfaces

```typescript
// Interfaces: PascalCase con prefijo "I" opcional
interface ContactFormProps {
  onSubmit: (data: FormData) => void;
  isLoading?: boolean;
}

// Types: PascalCase con sufijo "Type"
type NavigationItemType = {
  label: string;
  href: string;
  isActive?: boolean;
};
```

### Estructura de Componentes

#### Template Básico

```typescript
import type React from 'react';
import { useState, useEffect } from 'react';

interface ComponentProps {
  // Props del componente
  title: string;
  description?: string;
  onAction?: () => void;
}

const ComponentName: React.FC<ComponentProps> = ({
  title,
  description,
  onAction
}) => {
  // Estado local
  const [isLoading, setIsLoading] = useState(false);

  // Efectos
  useEffect(() => {
    // Lógica de efecto
  }, []);

  // Handlers
  const handleClick = () => {
    onAction?.();
  };

  // Render
  return (
    <div className="component-container">
      <h2 className="text-2xl font-bold">{title}</h2>
      {description && (
        <p className="text-gray-600">{description}</p>
      )}
      <button
        onClick={handleClick}
        className="btn-primary"
        disabled={isLoading}
      >
        {isLoading ? 'Cargando...' : 'Acción'}
      </button>
    </div>
  );
};

export default ComponentName;
```

## Patrones de Desarrollo

### Hooks Personalizados

#### useScrollToTop

```typescript
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);
};
```

#### useFormValidation

```typescript
import { useState } from 'react';

interface ValidationRules {
  required?: boolean;
  email?: boolean;
  minLength?: number;
}

export const useFormValidation = (initialValues: Record<string, string>) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (rules: Record<string, ValidationRules>) => {
    const newErrors: Record<string, string> = {};

    Object.keys(rules).forEach((field) => {
      const value = values[field];
      const rule = rules[field];

      if (rule.required && !value) {
        newErrors[field] = 'Este campo es requerido';
      }

      if (rule.email && value && !/\S+@\S+\.\S+/.test(value)) {
        newErrors[field] = 'Email inválido';
      }

      if (rule.minLength && value && value.length < rule.minLength) {
        newErrors[field] = `Mínimo ${rule.minLength} caracteres`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { values, setValues, errors, validate };
};
```

### Gestión de Estado

#### Estado Local vs Global

- **Estado Local (useState)**: Para estado específico del componente
- **Props**: Para comunicación padre-hijo
- **Context API**: Para estado global simple (tema, usuario)
- **External State**: Para estado complejo (React Query, Zustand)

#### Ejemplo de Context

```typescript
// contexts/ThemeContext.tsx
import { createContext, useContext, useState } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
```

## Estilos con Tailwind CSS

### Convenciones de Clases

#### Orden de Clases

```typescript
// Orden recomendado:
// 1. Layout (display, position, etc.)
// 2. Box Model (margin, padding, width, height)
// 3. Typography (font, text)
// 4. Visual (background, border, shadow)
// 5. Misc (transform, transition, etc.)

<div className="
  flex flex-col items-center justify-center
  w-full max-w-4xl mx-auto px-4 py-8
  text-center text-lg font-semibold
  bg-white rounded-lg border border-gray-200 shadow-lg
  transform hover:scale-105 transition-all duration-300
">
```

#### Clases Personalizadas Comunes

```css
/* src/index.css */

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .btn-primary {
    @apply px-6 py-3 bg-gradient-to-br from-[#25a86b] to-[#1a8a54] text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300;
  }

  .btn-secondary {
    @apply px-6 py-3 border-2 border-[#25a86b] text-[#25a86b] font-bold rounded-2xl hover:bg-[#25a86b] hover:text-white transition-all duration-300;
  }

  .section-container {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16;
  }

  .text-gradient {
    @apply bg-gradient-to-r from-[#25a86b] to-[#1a8a54] bg-clip-text text-transparent;
  }
}
```

### Responsive Design

#### Breakpoints de Tailwind

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

#### Ejemplo Responsive

```typescript
<div className="
  grid grid-cols-1 gap-4
  sm:grid-cols-2 sm:gap-6
  lg:grid-cols-3 lg:gap-8
  xl:grid-cols-4
">
  {/* Contenido */}
</div>
```

## Manejo de Formularios

### Validación de Formularios

```typescript
import { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es requerido';
    } else if (formData.message.length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Enviar formulario
      await submitForm(formData);
      // Manejar éxito
    } catch (error) {
      // Manejar error
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));

    // Limpiar error al escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Campos del formulario */}
    </form>
  );
};
```

## Optimización de Performance

### Lazy Loading de Componentes

```typescript
import { lazy, Suspense } from 'react';

// Lazy loading de páginas
const PortafolioPage = lazy(() => import('../pages/PortafolioPage'));
const PlanesPage = lazy(() => import('../pages/PlanesPage'));

// Uso con Suspense
<Suspense fallback={<div>Cargando...</div>}>
  <PortafolioPage />
</Suspense>
```

### Memorización de Componentes

```typescript
import { memo, useMemo, useCallback } from 'react';

// Memorización de componentes
const ExpensiveComponent = memo<Props>(({ data, onAction }) => {
  // Memorización de cálculos costosos
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveCalculation(item)
    }));
  }, [data]);

  // Memorización de callbacks
  const handleClick = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);

  return (
    <div>
      {processedData.map(item => (
        <div key={item.id} onClick={() => handleClick(item.id)}>
          {item.name}
        </div>
      ))}
    </div>
  );
});
```

### Optimización de Imágenes

```typescript
// Uso de lazy loading nativo
<img
  src="/images/hero.jpg"
  alt="Hero"
  loading="lazy"
  className="w-full h-auto"
/>

// Responsive images
<picture>
  <source
    media="(min-width: 768px)"
    srcSet="/images/hero-desktop.jpg"
  />
  <source
    media="(min-width: 480px)"
    srcSet="/images/hero-tablet.jpg"
  />
  <img
    src="/images/hero-mobile.jpg"
    alt="Hero"
    className="w-full h-auto"
  />
</picture>
```

## Testing

### Testing de Componentes

```typescript
// __tests__/Navigation.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navigation from '../components/sections/Navigation';

const NavigationWithRouter = () => (
  <BrowserRouter>
    <Navigation />
  </BrowserRouter>
);

describe('Navigation', () => {
  test('renders navigation links', () => {
    render(<NavigationWithRouter />);

    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Nosotros')).toBeInTheDocument();
    expect(screen.getByText('Portafolio')).toBeInTheDocument();
  });

  test('toggles mobile menu', () => {
    render(<NavigationWithRouter />);

    const menuButton = screen.getByLabelText('Toggle menu');
    fireEvent.click(menuButton);

    // Verificar que el menú móvil se muestra
  });
});
```

## Debugging

### Console Logs Estructurados

```typescript
// Uso de console.group para logs organizados
const debugFormSubmission = (formData: any) => {
  console.group('🚀 Form Submission');
  console.log('📝 Form Data:', formData);
  console.log('⏰ Timestamp:', new Date().toISOString());
  console.log('🌍 Environment:', process.env.NODE_ENV);
  console.groupEnd();
};

// Logs condicionales
const isDev = process.env.NODE_ENV === 'development';

const logError = (error: Error) => {
  if (isDev) {
    console.error('❌ Error:', error);
    console.trace();
  }
};
```

### React Developer Tools

- Instalar extensión React Developer Tools
- Usar Profiler para analizar performance
- Inspeccionar props y estado de componentes

## Git Workflow

### Commits Convencionales

```bash
# Tipos de commit
feat: nueva funcionalidad
fix: corrección de bugs
docs: documentación
style: formateo, sin cambios de código
refactor: refactoring de código
test: agregar tests
chore: tareas de mantenimiento

# Ejemplos
git commit -m "feat: add contact form validation"
git commit -m "fix: resolve mobile navigation bug"
git commit -m "docs: update component documentation"
```

### Branches

```bash
# Feature branches
git checkout -b feature/contact-form
git checkout -b feature/portfolio-gallery

# Hotfix branches
git checkout -b hotfix/navigation-bug

# Release branches
git checkout -b release/v1.0.0
```

## Mejores Prácticas

### Accesibilidad (a11y)

```typescript
// Usar semantic HTML
<nav aria-label="Navegación principal">
  <ul>
    <li><a href="/">Inicio</a></li>
  </ul>
</nav>

// Agregar ARIA labels
<button
  aria-label="Abrir menú de navegación"
  aria-expanded={isMenuOpen}
>
  ☰
</button>

// Manejar focus para keyboard navigation
<div
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
```

### SEO

```typescript
// Meta tags dinámicos
import { Helmet } from 'react-helmet-async';

const PageWithSEO: React.FC<{ title: string; description: string }> = ({
  title,
  description
}) => (
  <>
    <Helmet>
      <title>{title} | DogmaCode</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
    </Helmet>
    {/* Contenido de la página */}
  </>
);
```

### Seguridad

```typescript
// Sanitizar inputs
import DOMPurify from 'dompurify';

const sanitizeInput = (input: string) => {
  return DOMPurify.sanitize(input);
};

// Validar en frontend y backend
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
```

## Recursos y Referencias

- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Performance Optimization](https://web.dev/performance/)

## Próximos Pasos

1. Implementar testing automatizado
2. Configurar CI/CD pipeline
3. Optimizar bundle size
4. Mejorar métricas de performance
5. Implementar PWA features
