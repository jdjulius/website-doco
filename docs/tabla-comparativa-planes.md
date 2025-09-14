# Tabla Comparativa de Planes

## Descripción

La tabla comparativa de planes es una sección integral de `PlanesPage.tsx` que permite a los usuarios comparar de manera visual y detallada todas las características disponibles en cada uno de los 4 planes ofrecidos por DogmaCode.

## Implementación

### Ubicación
- **Archivo principal**: `src/pages/PlanesPage.tsx`
- **Componente relacionado**: `src/components/sections/Planes.tsx`

### Estructura de datos

La tabla se basa en un array de objetos `planComparison` que contiene:

```typescript
interface PlanComparison {
    feature: string;        // Nombre de la característica
    basico: string;         // Valor para plan básico
    medio: string;          // Valor para plan medio
    avanzado: string;       // Valor para plan avanzado
    premium: string;        // Valor para plan premium
}
```

### Características incluidas

1. **Precio**: $299, $449, $699, $999
2. **Número de Páginas**: 5, 8, 15, Ilimitadas
3. **Diseño Web Profesional**: Incluido en todos
4. **Diseño Responsive**: Incluido en todos
5. **Formulario de Contacto**: Incluido en todos
6. **SEO Básico**: Incluido en todos
7. **Hosting Gratuito**: 1, 1, 2, 3 años respectivamente
8. **Blog Integrado**: A partir del plan Medio
9. **Galería de Imágenes**: A partir del plan Medio
10. **Google Analytics**: A partir del plan Medio
11. **WhatsApp Integration**: A partir del plan Medio
12. **E-commerce**: Solo Avanzado (50 productos) y Premium (ilimitado)
13. **Panel de Administración**: Solo Avanzado y Premium
14. **Redes Sociales**: Solo Avanzado y Premium
15. **Multilingüe**: Solo Premium
16. **Soporte**: Escalado según el plan

### Características visuales

- **Diseño responsivo**: La tabla se adapta a diferentes tamaños de pantalla
- **Scroll horizontal**: En dispositivos móviles permite desplazamiento lateral
- **Indicadores visuales**: 
  - ✓ verde para características incluidas
  - ✗ rojo para características no incluidas
  - Texto descriptivo para características variables
- **Destacado del plan Premium**: Fondo especial con color `bg-[#25a86b]/5`
- **Animaciones**: Efectos de hover y transiciones suaves

### Integración con el sistema

La tabla comparativa está sincronizada con:
- **Componente Planes.tsx**: Las características mostradas coinciden exactamente
- **Sistema de navegación**: Los botones de acción dirigen a la página de contacto
- **Tracking de analytics**: Se registra la visualización de la página

## Criterios de éxito ✅

1. **Consistencia de datos**: Todas las características coinciden con `Planes.tsx`
2. **Diseño responsivo**: Funciona correctamente en móviles, tablets y desktop
3. **Usabilidad**: Fácil comparación visual entre planes
4. **Accesibilidad**: Contraste adecuado y navegación por teclado
5. **Performance**: Carga rápida y animaciones fluidas

## Mantenimiento

Para mantener la tabla actualizada:

1. **Sincronización**: Cualquier cambio en `Planes.tsx` debe reflejarse en `planComparison`
2. **Nuevas características**: Agregar filas al array manteniendo la estructura
3. **Precios**: Actualizar cuando sea necesario en ambos componentes
4. **Testing**: Verificar en múltiples dispositivos después de cambios

## Tecnologías utilizadas

- **React 18** con TypeScript
- **Tailwind CSS** para estilos
- **Intersection Observer API** para animaciones
- **React Router** para navegación
