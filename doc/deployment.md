# Documentación de Despliegue

## Plataformas de Despliegue

### Netlify (Principal)

**Configuración**: `netlify.toml`  
**URL de Producción**: `https://dogmacode.netlify.app` (o dominio personalizado)

#### Configuración Básica

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"
  NPM_VERSION = "9"

# SPA Routing
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# Security Headers
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"

# Cache static assets
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

# Cache images
[[headers]]
  for = "/*.jpg"
  [headers.values]
    Cache-Control = "public, max-age=31536000"

[[headers]]
  for = "/*.png"
  [headers.values]
    Cache-Control = "public, max-age=31536000"

[[headers]]
  for = "/*.svg"
  [headers.values]
    Cache-Control = "public, max-age=31536000"
```

#### Variables de Entorno en Netlify

```bash
# En Netlify Dashboard > Site Settings > Environment Variables
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
NODE_VERSION=18
```

#### Deploy Hooks

```bash
# Webhook para deploy automático
https://api.netlify.com/build_hooks/xxxxxxxxxxxxxxxxxxxxx

# Trigger deploy desde GitHub
curl -X POST -d {} https://api.netlify.com/build_hooks/xxxxxxxxxxxxxxxxxxxxx
```

#### Configuración de Dominio Personalizado

1. **Agregar dominio** en Netlify Dashboard
2. **Configurar DNS** en el proveedor de dominio:
   ```
   CNAME www dogmacode.netlify.app
   A @ 75.2.60.5
   ```
3. **SSL automático** se configura automáticamente

---

### Vercel (Alternativo)

#### Configuración

```json
// vercel.json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "handle": "filesystem"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

#### Deploy con Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy de prueba
vercel

# Deploy a producción
vercel --prod
```

---

### GitHub Pages (Alternativo)

#### GitHub Actions Workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build
        env:
          VITE_EMAILJS_SERVICE_ID: ${{ secrets.VITE_EMAILJS_SERVICE_ID }}
          VITE_EMAILJS_TEMPLATE_ID: ${{ secrets.VITE_EMAILJS_TEMPLATE_ID }}
          VITE_EMAILJS_PUBLIC_KEY: ${{ secrets.VITE_EMAILJS_PUBLIC_KEY }}
          VITE_GA_TRACKING_ID: ${{ secrets.VITE_GA_TRACKING_ID }}

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        if: github.ref == 'refs/heads/main'
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

#### Configuración de Vite para GitHub Pages

```typescript
// vite.config.ts para GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/website-Qualyzer/', // Nombre del repositorio
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
```

---

## Configuración de Build

### Scripts de Package.json

```json
{
  "scripts": {
    "dev": "vite --host 0.0.0.0",
    "build": "tsc -b && vite build --outDir dist",
    "build:production": "npm run lint && npm run build",
    "preview": "vite preview",
    "lint": "bunx biome lint --write && bunx tsc --noEmit",
    "format": "bunx biome format --write",
    "clean": "rm -rf dist node_modules/.vite",
    "analyze": "npm run build && npx vite-bundle-analyzer dist"
  }
}
```

### Optimización de Build

```typescript
// vite.config.ts - Configuración optimizada
export default defineConfig({
  plugins: [react()],

  build: {
    outDir: 'dist',
    assetsDir: 'assets',

    // Optimización de chunks
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk
          vendor: ['react', 'react-dom', 'react-router-dom'],

          // EmailJS chunk
          email: ['@emailjs/browser'],

          // Pages chunks
          pages: [
            './src/pages/Home.tsx',
            './src/pages/PortafolioPage.tsx',
            './src/pages/PlanesPage.tsx',
          ],
        },

        // Nombres de archivos consistentes
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]',
      },
    },

    // Minificación
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remover console.logs en producción
        drop_debugger: true,
      },
    },

    // Source maps solo en development
    sourcemap: process.env.NODE_ENV === 'development',

    // Límite de warnings de chunk size
    chunkSizeWarningLimit: 1000,
  },

  // Optimización de dependencias
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', '@emailjs/browser'],
  },
});
```

---

## Pipeline de CI/CD

### GitHub Actions (Completo)

```yaml
# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: 18

jobs:
  # Job de testing y linting
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Type check
        run: npx tsc --noEmit

      - name: Run tests
        run: npm test -- --coverage

      - name: Upload coverage
        uses: codecov/codecov-action@v3
        if: success()

  # Job de build
  build:
    runs-on: ubuntu-latest
    needs: test

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build project
        run: npm run build
        env:
          VITE_EMAILJS_SERVICE_ID: ${{ secrets.VITE_EMAILJS_SERVICE_ID }}
          VITE_EMAILJS_TEMPLATE_ID: ${{ secrets.VITE_EMAILJS_TEMPLATE_ID }}
          VITE_EMAILJS_PUBLIC_KEY: ${{ secrets.VITE_EMAILJS_PUBLIC_KEY }}
          VITE_GA_TRACKING_ID: ${{ secrets.VITE_GA_TRACKING_ID }}

      - name: Upload build artifacts
        uses: actions/upload-artifact@v3
        with:
          name: dist
          path: dist/

  # Job de deploy (solo en main)
  deploy:
    runs-on: ubuntu-latest
    needs: [test, build]
    if: github.ref == 'refs/heads/main'

    steps:
      - name: Download build artifacts
        uses: actions/download-artifact@v3
        with:
          name: dist
          path: dist/

      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v1.2
        with:
          publish-dir: './dist'
          production-branch: main
          github-token: ${{ secrets.GITHUB_TOKEN }}
          deploy-message: 'Deploy from GitHub Actions'
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Pre-commit Hooks

```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged",
      "commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
    }
  },
  "lint-staged": {
    "src/**/*.{ts,tsx}": ["bunx biome format --write", "bunx biome lint --write", "git add"],
    "src/**/*.{css,scss}": ["prettier --write", "git add"]
  }
}
```

---

## Monitoring y Performance

### Lighthouse CI

```yaml
# .github/workflows/lighthouse.yml
name: Lighthouse CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lighthouse:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Serve and test
        run: |
          npm install -g @lhci/cli
          lhci autorun
        env:
          LHCI_GITHUB_APP_TOKEN: ${{ secrets.LHCI_GITHUB_APP_TOKEN }}
```

```javascript
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.95 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
```

### Bundle Analysis

```bash
# Analizar bundle size
npm run build
npx vite-bundle-analyzer dist

# Alternativo con webpack-bundle-analyzer
npm install -g webpack-bundle-analyzer
webpack-bundle-analyzer dist/assets
```

---

## Configuración de Dominios

### DNS Configuration

```bash
# Para www.dogmacode.com
CNAME www dogmacode.netlify.app

# Para dogmacode.com (apex domain)
A @ 75.2.60.5
AAAA @ 2600:1f14:e22:d700::2

# Subdominio para staging
CNAME staging staging--dogmacode.netlify.app
```

### SSL/TLS Configuration

- **Netlify**: SSL automático con Let's Encrypt
- **Vercel**: SSL automático incluido
- **GitHub Pages**: SSL automático para dominios .github.io

---

## Ambientes de Desarrollo

### Development

```bash
# Variables de entorno local
# .env.local
VITE_GA_TRACKING_ID=G-XXXXXXXXXX-DEV
VITE_EMAILJS_SERVICE_ID=service_dev
NODE_ENV=development

# Ejecutar
npm run dev
```

### Staging

```bash
# Deploy a staging
git push origin develop

# Variables específicas de staging
VITE_GA_TRACKING_ID=G-XXXXXXXXXX-STAGING
VITE_API_BASE_URL=https://staging-api.dogmacode.com
```

### Production

```bash
# Deploy a producción
git push origin main

# Variables de producción
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
VITE_API_BASE_URL=https://api.dogmacode.com
```

---

## Scripts de Deployment

### Deploy Script

```bash
#!/bin/bash
# scripts/deploy.sh

echo "🚀 Starting deployment process..."

# Verificar que estamos en main branch
BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [[ "$BRANCH" != "main" ]]; then
  echo "❌ Must be on main branch to deploy"
  exit 1
fi

# Verificar que no hay cambios sin commitear
if [[ -n $(git status --porcelain) ]]; then
  echo "❌ There are uncommitted changes"
  exit 1
fi

# Ejecutar tests
echo "🧪 Running tests..."
npm test

# Linting
echo "🔍 Running linter..."
npm run lint

# Build
echo "🏗️ Building project..."
npm run build

# Deploy
echo "🌐 Deploying to Netlify..."
netlify deploy --prod --dir=dist

echo "✅ Deployment completed successfully!"
```

### Environment Setup Script

```bash
#!/bin/bash
# scripts/setup-env.sh

echo "🔧 Setting up environment..."

# Verificar Node.js version
NODE_VERSION=$(node -v)
echo "Node.js version: $NODE_VERSION"

# Instalar dependencias
npm ci

# Configurar variables de entorno
if [ ! -f .env.local ]; then
  echo "📝 Creating .env.local file..."
  cp .env.example .env.local
  echo "Please update .env.local with your credentials"
fi

# Verificar build
npm run build

echo "✅ Environment setup completed!"
```

---

## Rollback y Recovery

### Rollback Strategy

```bash
# Rollback en Netlify
netlify sites:list
netlify api listSiteDeploys --site-id YOUR_SITE_ID
netlify api restoreSiteDeploy --site-id YOUR_SITE_ID --deploy-id PREVIOUS_DEPLOY_ID

# Rollback en Vercel
vercel rollback DEPLOYMENT_URL

# Rollback con Git
git revert HEAD
git push origin main
```

### Backup Strategy

```bash
# Backup automático de builds
# En CI/CD pipeline
- name: Backup build
  run: |
    tar -czf backup-$(date +%Y%m%d-%H%M%S).tar.gz dist/
    aws s3 cp backup-*.tar.gz s3://dogmacode-backups/builds/
```

---

## Checklist de Deployment

### Pre-deployment

- [ ] Tests passing
- [ ] Lint checks passing
- [ ] TypeScript compilation successful
- [ ] Build size analysis
- [ ] Environment variables configured
- [ ] SSL certificates valid
- [ ] DNS configuration correct

### Post-deployment

- [ ] Site loads correctly
- [ ] All pages accessible
- [ ] Forms working (EmailJS)
- [ ] Analytics tracking
- [ ] Performance metrics acceptable
- [ ] SEO meta tags present
- [ ] Mobile responsiveness
- [ ] Cross-browser compatibility

### Monitoring

- [ ] Uptime monitoring active
- [ ] Error tracking configured
- [ ] Performance monitoring
- [ ] Analytics dashboard
- [ ] Backup systems operational

Esta documentación proporciona una guía completa para el despliegue del proyecto en diferentes plataformas, configuración de CI/CD, optimización de builds y estrategias de monitoring.
