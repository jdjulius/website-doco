# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ["./tsconfig.node.json", "./tsconfig.app.json"],
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from "eslint-plugin-react";

export default tseslint.config({
  // Set the react version
  settings: { react: { version: "18.3" } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs["jsx-runtime"].rules,
  },
});
```

# Proyecto Vite + React + TailwindCSS

Este proyecto utiliza [Vite](https://vitejs.dev/) como herramienta de construcción, [React](https://react.dev/) para la interfaz y [TailwindCSS](https://tailwindcss.com/) para los estilos.

## Estructura de Archivos

- **vite.config.ts**  
  Archivo de configuración principal de Vite. Aquí puedes agregar plugins (como React), configurar rutas, alias, optimizaciones, etc.

- **package.json**  
  Define las dependencias del proyecto, scripts de npm (`dev`, `build`, `preview`), nombre del proyecto y otra metadata.

- **tsconfig.json**  
  Configuración de TypeScript. Define cómo se compila el código TypeScript a JavaScript.

- **tailwind.config.js**  
  Configuración de TailwindCSS. Aquí puedes personalizar temas, colores, breakpoints, etc.

- **postcss.config.js**  
  Configuración de PostCSS, que Tailwind usa para procesar los estilos CSS.

- **src/**  
  Carpeta principal del código fuente.

  - **main.tsx**: Punto de entrada de la aplicación React.
  - **App.tsx**: Componente principal de la aplicación.
  - **index.css**: Archivo CSS global donde se importan las directivas de Tailwind (`@tailwind base;`, etc.).

- **public/**  
  Archivos estáticos que se copian tal cual al build final (por ejemplo, `index.html`, favicon, imágenes).

- **dist/**  
  Carpeta generada automáticamente al compilar (`npm run build`). Contiene los archivos listos para producción.

## Scripts útiles

- `npm run dev`  
  Inicia el servidor de desarrollo.

- `npm run build`  
  Compila la aplicación para producción en la carpeta `dist`.

- `npm run preview`  
  Sirve localmente el build de producción para pruebas.

---

¿Quieres una explicación más detallada de algún archivo
