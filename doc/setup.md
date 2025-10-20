# Configuración y Setup del Proyecto

## Requisitos Previos

### Software Necesario

- **Node.js**: Versión 18 o superior
- **npm** o **yarn** o **bun**: Gestor de paquetes
- **Git**: Control de versiones
- **Visual Studio Code**: Editor recomendado

### Extensiones Recomendadas para VS Code

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Importer
- Prettier - Code formatter
- Biome (para linting)
- Auto Rename Tag
- Bracket Pair Colorizer

## Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/jdjulius/website-Qualyzer.git
cd website-Qualyzer
```

### 2. Instalar Dependencias

```bash
# Con npm
npm install

# Con yarn
yarn install

# Con bun (recomendado para mejor performance)
bun install
```

### 3. Configuración de Variables de Entorno

Crear un archivo `.env.local` en la raíz del proyecto:

```env
# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Google Analytics
VITE_GA_TRACKING_ID=G-XXXXXXXXXX

# Formspree (alternativo)
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

### 4. Configuración de EmailJS

1. Crear cuenta en [EmailJS](https://www.emailjs.com/)
2. Configurar un servicio de email (Gmail, Outlook, etc.)
3. Crear un template de email
4. Obtener las claves y agregarlas al archivo `.env.local`

Ver [EMAILJS_SETUP.md](../EMAILJS_SETUP.md) para instrucciones detalladas.

### 5. Configuración de Google Analytics

1. Crear cuenta en [Google Analytics](https://analytics.google.com/)
2. Configurar una propiedad para el sitio web
3. Obtener el Tracking ID
4. Agregarlo al archivo `.env.local`

Ver [GOOGLE_ANALYTICS_SETUP.md](../GOOGLE_ANALYTICS_SETUP.md) para más detalles.

## Scripts Disponibles

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
# El sitio estará disponible en http://localhost:5173

# Con host específico (para desarrollo en red local)
npm run dev -- --host 0.0.0.0
```

### Build y Producción

```bash
# Compilar TypeScript y construir para producción
npm run build

# Vista previa de la build de producción
npm run preview
```

### Linting y Formateo

```bash
# Ejecutar linter y corregir errores automáticamente
npm run lint

# Formatear código con Biome
npm run format

# Verificar tipos de TypeScript sin generar output
npx tsc --noEmit
```

## Configuraciones del Proyecto

### Vite Configuration (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Permite acceso desde red local
    port: 5173, // Puerto de desarrollo
    strictPort: false, // Permite puerto alternativo si 5173 está ocupado
  },
  build: {
    outDir: 'dist', // Directorio de salida
    rollupOptions: {
      output: {
        manualChunks: undefined, // Optimización de chunks
      },
    },
  },
});
```

### TypeScript Configuration (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

### Tailwind Configuration (`tailwind.config.js`)

```javascript
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dogma-green': '#25a86b',
        'dogma-dark': '#2f3240',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
```

### Biome Configuration (`biome.json`)

```json
{
  "$schema": "https://biomejs.dev/schemas/1.9.4/schema.json",
  "organizeImports": {
    "enabled": true
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2
  }
}
```

## Estructura de Archivos de Configuración

```
├── .env.local              # Variables de entorno (no commitear)
├── .gitignore              # Archivos ignorados por Git
├── biome.json              # Configuración de Biome
├── index.html              # Template HTML principal
├── netlify.toml            # Configuración de Netlify
├── package.json            # Dependencias y scripts
├── postcss.config.js       # Configuración de PostCSS
├── tailwind.config.js      # Configuración de Tailwind CSS
├── tsconfig.json           # Configuración de TypeScript
└── vite.config.ts          # Configuración de Vite
```

## Solución de Problemas Comunes

### Error: "Module not found"

```bash
# Limpiar cache y reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: Puerto ya en uso

```bash
# Cambiar puerto en vite.config.ts o usar puerto automático
npm run dev -- --port 3000
```

### Problemas con TypeScript

```bash
# Verificar errores de tipos
npx tsc --noEmit

# Reiniciar servidor TypeScript en VS Code
Ctrl+Shift+P > "TypeScript: Restart TS Server"
```

### Error de CORS con EmailJS

- Verificar configuración de dominio en EmailJS
- Comprobar que las variables de entorno estén correctas
- Ver [TROUBLESHOOTING_EMAIL.md](../TROUBLESHOOTING_EMAIL.md)

## Recursos Adicionales

- [Documentación de Vite](https://vitejs.dev/)
- [Documentación de React](https://react.dev/)
- [Documentación de Tailwind CSS](https://tailwindcss.com/)
- [Documentación de TypeScript](https://www.typescriptlang.org/)
- [Documentación de React Router](https://reactrouter.com/)

## Siguientes Pasos

Después de completar la configuración:

1. Revisar la [Guía de Desarrollo](./development.md)
2. Familiarizarse con los [Componentes](./components.md)
3. Entender la estructura de [Páginas](./pages.md)
4. Configurar [Servicios Externos](./services.md)
5. Preparar el [Despliegue](./deployment.md)
