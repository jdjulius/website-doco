# Análisis de Estructura: qué quitar, qué agregar, qué reestructurar

> Visión general del sitio como sistema — evaluando si las páginas y secciones actuales sirven al objetivo de marca premium y a la conversión real de clientes.

---

## Estructura actual del sitio

```
dogmacode.com/
├── Inicio (Home)
├── Nosotros
├── Portafolio
├── Planes
├── Emprendedores
└── Contacto
```

6 páginas en el menú principal. La navegación es limpia, pero hay problemas de redundancia entre páginas que generan experiencias repetitivas y diluyen el impacto de cada sección.

---

## Lo que debe QUITARSE o CONSOLIDARSE

### 1. Formulario de contacto completo en el Home

El home tiene un formulario de 5 campos al final de la página, siendo que ya existe una página `/contacto` dedicada y un botón flotante de WhatsApp. Esta triplicación fragmenta la experiencia y alarga el home innecesariamente.

**Acción:** Reemplazar el formulario del home por un CTA de 2 líneas + botón, apuntando a `/contacto` o al WhatsApp.

---

### 2. Sección "Características de las páginas web" en Home

Lista de 9 features técnicas (Google Maps, botones de chat, formulario de contacto, galería...) que cualquier agencia ofrecería. No diferencia, no eleva la marca, ocupa espacio valioso en la primera página que el visitante ve.

**Acción:** Eliminar o integrar los 2–3 features más diferenciadoras dentro de la sección de planes, donde tienen contexto real.

---

### 3. La sección "¿Por qué elegirnos?" en la página de Contacto

En la página de contacto, el visitante ya está convencido de contactar. Una sección de argumentos de venta en ese momento interrumpe el flujo y puede percibirse como inseguridad de marca.

**Acción:** Eliminar como sección. Convertir en 3 líneas de confianza pequeñas bajo el formulario.

---

### 4. Testimonios repetidos en 4 páginas distintas (Home, Nosotros, Portafolio, Emprendedores)

Los mismos testimonios (o versiones casi idénticas) aparecen en múltiples páginas. Esto no refuerza — satura. Un visitante que navega el sitio los ve 3–4 veces y dejan de tener impacto.

**Acción:** Asignar un eje único de testimonios a cada página:
- **Home:** resultados cuantitativos (+% ventas, +% reservas)
- **Nosotros:** proceso y relación de trabajo
- **Portafolio:** transformación de negocio (antes/después)
- **Emprendedores:** primeros pasos, crecimiento desde cero

---

### 5. La comparativa de planes en la Home

Mostrar la tabla de precios completa (con comparativa en quetzales) en el home hace que la primera impresión sea de tienda en línea, no de estudio premium.

**Acción:** En Home, reducir a 2–3 planes con precio limpio y botón "Ver todos los planes". La tabla completa vive en `/planes`.

---

## Lo que debe AGREGARSE

### 1. Sección de equipo en Nosotros *(alto impacto)*

Ninguna página actual tiene caras o nombres del equipo. Para una marca que quiere transmitir cuidado y confianza, humanizar la propuesta con al menos 2–3 personas es esencial. Las marcas que "se ven caras" no son anónimas.

**Formato sugerido:**
- Foto + nombre + rol
- Una línea de valor personal (no bio corporativa)
- Quizás: un hecho curioso o filosofía de trabajo
- Ubicación: dentro de la página Nosotros, antes de los testimonios

---

### 2. Página o sección de "Casos de Estudio" *(alto impacto)*

El portafolio actual es una galería de fichas técnicas. Los casos más fuertes (Vitalis, Enigma Vape, Lunaris, Nova ERP) merecen un formato expandido de historia: el reto, la solución, el resultado. Este es el argumento de venta más poderoso que tiene DogmaCode y hoy no existe en ningún lugar del sitio.

**Opciones:**
- **Opción A:** Dentro de la página Portafolio, como sección "Casos destacados" antes del grid completo.
- **Opción B:** Página separada `/casos` o `/resultados`, enlazada desde el menú o desde el home.

La Opción A es más rápida de implementar y probablemente suficiente para empezar.

---

### 3. Página de "Proceso" (o sección expandida) *(medio impacto)*

El proceso de trabajo aparece resumido en Nosotros en 5 pasos con muy poco detalle. Para clientes que están evaluando confiar su marca a una agencia, el proceso es uno de los factores de decisión más importantes — quieren saber exactamente qué va a pasar desde que firman hasta que lanzan.

Una página o sección dedicada al proceso, con más detalle en cada etapa, puede cerrar dudas antes de que el cliente llegue al formulario.

**Nota:** Ya existe un diagrama del proceso de venta y desarrollo en los archivos del proyecto (`Proceso de venta/`). Ese material puede ser la base para esta sección.

---

### 4. Sección de "Preguntas Frecuentes" global *(medio impacto)*

Actualmente el FAQ solo existe en la página de Planes (3 preguntas). Hay preguntas que los clientes hacen antes de comprar que no están respondidas en ningún lugar del sitio: ¿qué necesito tener listo?, ¿puedo pagar en cuotas?, ¿qué pasa si quiero cambios después?, ¿tienen clientes en Guatemala o solo fuera?

**Opciones:**
- Expandir el FAQ de Planes con 6–8 preguntas.
- Crear una sección de FAQ en el Home (al fondo, antes del footer) para que sea visible desde la primera página.

---

### 5. Meta descripción en el Home *(bajo impacto, fácil de implementar)*

La meta descripción actual del home es: "DogmaCode — Desarrollo web profesional en Guatemala. Páginas web desde $299 con hosting incluido, SEO optimizado y soporte 24/7. Más de 100 proyectos exitosos."

Esta es la primera impresión en Google. Liderar con el precio (`desde $299`) en el snippet de búsqueda contradice el posicionamiento premium.

**Propuesta:** "DogmaCode — Diseño web a la medida en Guatemala. Construimos presencias digitales que generan resultados medibles para empresas que quieren una marca que se vea y funcione como premium."

---

### 6. Blog o sección de contenido *(largo plazo, alto potencial)*

No existe en el sitio ninguna sección de contenido (artículos, guías, recursos). Para un posicionamiento premium y de autoridad, el contenido de valor es lo que diferencia a un estudio de referencia de una agencia genérica. Un blog técnico o de estrategia digital también mejora el SEO de forma sostenida.

**Recomendación:** No es urgente, pero vale la pena incluirlo en el roadmap. El pie del footer ya lista "Blog" como enlace potencial en el área de Servicios — no está activo, pero existe la intención.

---

## Análisis de la página "Emprendedores": ¿mantener o integrar?

Esta es la decisión más estratégica sobre la estructura del sitio.

**Argumentos para mantenerla separada:**
- Es el plan de mayor volumen de ventas probable
- Tiene un público diferente (emprendedores vs. directores de empresa)
- Una landing page específica convierte mejor que una sección dentro de Planes

**Argumentos para integrarla en Planes:**
- Genera señales contradictorias para un visitante que llega buscando algo premium
- Duplica contenido y aumenta la carga de mantenimiento
- El Plan Emprendedor ya aparece en la tabla de Planes — tener dos lugares para el mismo plan genera confusión

**Recomendación:** **Mantenerla separada pero reposicionar el tono.** La solución no es eliminarla sino asegurarse de que no contradiga el resto del sitio en términos de percepción de marca. Ver análisis detallado en `05-emprendedores.md`.

---

## Mapa de estructura recomendada

```
dogmacode.com/
├── Inicio (Home)                  → Reducido, enfocado en portafolio y resultado
├── Nosotros                       → + Sección de equipo
├── Portafolio                     → + Casos destacados con historia de transformación
├── Proceso (nuevo o en Nosotros)  → Detalle de las etapas de trabajo
├── Planes                         → Sin comparativa agresiva; con opción de plan a medida visible
├── Emprendedores                  → Reposicionado (ver análisis)
└── Contacto                       → Simplificado, sin sección de ventas
```

---

## Priorización global de cambios de estructura

| Prioridad | Cambio estructural |
|---|---|
| 🔴 Alta | Agregar sección de equipo en Nosotros |
| 🔴 Alta | Agregar Casos Destacados (historias de transformación) en Portafolio |
| 🔴 Alta | Eliminar formulario completo de contacto del Home |
| 🔴 Alta | Eliminar/reducir sección de características técnicas del Home |
| 🟡 Media | Expandir el proceso de trabajo (en Nosotros o página separada) |
| 🟡 Media | Expandir el FAQ con preguntas reales de clientes |
| 🟡 Media | Actualizar la meta descripción del Home |
| 🟢 Baja | Crear sección de blog/contenido (roadmap a mediano plazo) |
| 🟢 Baja | Evaluar si "Emprendedores" se mantiene como página separada a largo plazo |
