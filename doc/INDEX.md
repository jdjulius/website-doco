# Índice de Documentación - DogmaCode

Este directorio contiene toda la documentación técnica y de usuario del proyecto DogmaCode. La documentación está organizada para diferentes audiencias y propósitos.

## 📖 Documentación Principal

### [README.md](./README.md)

**Audiencia**: Desarrolladores, Project Managers, Stakeholders  
**Contenido**: Visión general completa del proyecto, arquitectura, tecnologías y estructura general.

## 🚀 Para Desarrolladores

### [setup.md](./setup.md)

**Audiencia**: Desarrolladores nuevos en el proyecto  
**Contenido**:

- Instalación y configuración inicial
- Variables de entorno
- Scripts disponibles
- Configuración de herramientas de desarrollo
- Solución de problemas comunes

### [development.md](./development.md)

**Audiencia**: Desarrolladores activos del proyecto  
**Contenido**:

- Estándares de código y convenciones
- Patrones de desarrollo recomendados
- Estructura de componentes
- Manejo de estado y hooks
- Mejores prácticas de React y TypeScript
- Testing y debugging

### [components.md](./components.md)

**Audiencia**: Desarrolladores frontend  
**Contenido**:

- Visión general de la arquitectura de componentes
- Estadísticas de uso de componentes
- Referencias a documentación organizada por uso

### [sections/](./sections/) - Análisis Detallado de Componentes

**Audiencia**: Desarrolladores, Tech Leads  
**Contenido**:

- **[used/](./sections/used/)**: Componentes activos (32 componentes)
- **[unused/](./sections/unused/)**: Componentes no utilizados (4 componentes)
- Análisis de reutilización y métricas
- Recomendaciones de optimización y limpieza

### [pages.md](./pages.md)

**Audiencia**: Desarrolladores, UX/UI Designers  
**Contenido**:

- Estructura de todas las páginas
- Routing y navegación
- SEO y meta tags
- Performance y optimización
- Patrones de página comunes

### [services.md](./services.md)

**Audiencia**: Desarrolladores backend/fullstack  
**Contenido**:

- Integración con APIs externas
- Configuración de EmailJS
- Google Analytics implementation
- Servicios de terceros
- Variables de entorno para servicios

## 🚀 Para DevOps y Deployment

### [deployment.md](./deployment.md)

**Audiencia**: DevOps Engineers, Desarrolladores Senior  
**Contenido**:

- Configuración de deployment en múltiples plataformas
- CI/CD pipelines
- Variables de entorno de producción
- Monitoring y performance
- Rollback strategies
- Optimización de builds

## 👥 Para Usuarios Finales

### [user-manual.md](./user-manual.md)

**Audiencia**: Usuarios finales del sitio web  
**Contenido**:

- Guía de navegación del sitio
- Cómo usar formularios de contacto
- Funciones del portafolio
- Comparación de planes
- Solución de problemas comunes
- Mejores prácticas para contactar

## 📁 Estructura de la Documentación

```
doc/
├── README.md              # Visión general del proyecto
├── INDEX.md              # Este archivo - índice de documentación
├── setup.md              # Configuración inicial y setup
├── development.md        # Guía de desarrollo y estándares
├── components.md         # Documentación de componentes (visión general)
├── pages.md             # Documentación de páginas
├── services.md          # APIs y servicios externos
├── deployment.md        # Despliegue y DevOps
├── user-manual.md       # Manual de usuario final
└── sections/            # Análisis detallado de componentes
    ├── README.md        # Índice y estadísticas de componentes
    ├── used/           # Componentes activos (32)
    │   └── README.md   # Lista y categorización de componentes utilizados
    └── unused/         # Componentes no utilizados (4)
        └── README.md   # Análisis y recomendaciones de limpieza
```

## 🎯 Cómo Usar Esta Documentación

### Si eres un **Desarrollador Nuevo**:

1. Comienza con [README.md](./README.md) para entender el proyecto
2. Sigue [setup.md](./setup.md) para configurar tu entorno
3. Lee [development.md](./development.md) para conocer los estándares
4. Consulta [components.md](./components.md) y [pages.md](./pages.md) según necesites

### Si eres un **Desarrollador Experimentado**:

1. Revisa [README.md](./README.md) para la arquitectura
2. Consulta [components.md](./components.md) y [services.md](./services.md) como referencia
3. Usa [deployment.md](./deployment.md) para deployment y CI/CD

### Si eres **DevOps/Infrastructure**:

1. Enfócate en [deployment.md](./deployment.md)
2. Revisa [services.md](./services.md) para entender las integraciones
3. Consulta [setup.md](./setup.md) para entender las dependencias

### Si eres **Product Manager/Stakeholder**:

1. Lee [README.md](./README.md) para la visión general
2. Consulta [user-manual.md](./user-manual.md) para entender la experiencia del usuario
3. Revisa [pages.md](./pages.md) para entender las funcionalidades

### Si eres **Usuario Final**:

1. Ve directamente a [user-manual.md](./user-manual.md)
2. Consulta las secciones específicas según tu necesidad

## 🔄 Mantenimiento de la Documentación

### Cuándo Actualizar

- **Nuevas funcionalidades**: Actualizar componentes.md y pages.md
- **Cambios en deployment**: Actualizar deployment.md
- **Nuevos servicios**: Actualizar services.md
- **Cambios en UX**: Actualizar user-manual.md
- **Nuevos estándares**: Actualizar development.md

### Responsabilidades

- **Desarrolladores**: Mantener components.md, development.md
- **DevOps**: Mantener deployment.md, services.md
- **Product Manager**: Mantener user-manual.md, README.md
- **Tech Lead**: Revisar y aprobar cambios en toda la documentación

## 🏷️ Convenciones de Documentación

### Formato

- **Markdown**: Todos los archivos en formato .md
- **Estructura**: Headers jerárquicos (H1, H2, H3)
- **Código**: Bloques de código con syntax highlighting
- **Enlaces**: Enlaces relativos entre documentos

### Estilo

- **Claridad**: Lenguaje claro y conciso
- **Ejemplos**: Incluir ejemplos de código cuando sea relevante
- **Actualidad**: Mantener información actualizada
- **Completitud**: Cubrir casos de uso comunes y edge cases

### Versionado

- **Cambios menores**: Commit directo a main
- **Cambios mayores**: Pull request con revisión
- **Sincronización**: Documentación debe estar sincronizada con código

## 📞 Contacto para Documentación

Si encuentras algún error en la documentación o necesitas agregar información:

1. **Issues**: Crear un issue en GitHub describiendo el problema
2. **Pull Requests**: Contribuir directamente con mejoras
3. **Contacto directo**: Contactar al Tech Lead del proyecto

## 📋 Checklist de Documentación

### Para Nuevas Funcionalidades

- [ ] Actualizar README.md si hay cambios arquitectónicos
- [ ] Documentar nuevos componentes en components.md
- [ ] Actualizar pages.md si hay nuevas páginas o cambios en routing
- [ ] Agregar configuración de servicios en services.md
- [ ] Actualizar user-manual.md con nuevas funcionalidades para usuarios
- [ ] Revisar deployment.md si hay cambios en build o deployment

### Para Releases

- [ ] Revisar toda la documentación
- [ ] Verificar que los ejemplos de código funcionen
- [ ] Actualizar screenshots y ejemplos visuales
- [ ] Verificar enlaces internos y externos
- [ ] Confirmar que las variables de entorno estén documentadas

## 🔗 Enlaces Útiles

- **Repositorio**: [GitHub - website-Qualyzer](https://github.com/jdjulius/website-Qualyzer)
- **Sitio Web**: [DogmaCode](https://dogmacode.com)
- **Documentación de React**: [React Docs](https://react.dev/)
- **Documentación de TypeScript**: [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- **Documentación de Tailwind CSS**: [Tailwind CSS](https://tailwindcss.com/docs)
- **Documentación de Vite**: [Vite Guide](https://vitejs.dev/guide/)

---

**Última actualización**: Octubre 2025  
**Mantenida por**: Equipo de Desarrollo DogmaCode
