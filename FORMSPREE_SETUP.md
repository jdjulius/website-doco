# Configuración de Formspree (Opción Más Fácil)

Formspree es la forma más sencilla de hacer que tu formulario de contacto funcione. Es gratis hasta 50 envíos por mes.

## Pasos para configurar Formspree:

### 1. Crear cuenta en Formspree

1. Ve a [https://formspree.io/](https://formspree.io/)
2. Crea una cuenta gratuita
3. Verifica tu email

### 2. Crear un nuevo formulario

1. En el dashboard, haz clic en "New Form"
2. Ingresa tu email de destino: `info@dogmacode.com`
3. Dale un nombre al formulario: "Qualyzer Contact Form"
4. Copia el **Form ID** que aparece (algo como: `xpznvqrl`)

### 3. Configurar en tu proyecto

Tienes dos opciones:

#### Opción A: Variable de entorno (Recomendado)

1. Crea un archivo `.env` en la raíz del proyecto:

```
VITE_FORMSPREE_FORM_ID=tu_form_id_aqui
```

2. El código ya está preparado para leer esta variable

#### Opción B: Editar directamente el código

En `src/services/emailService.ts`, reemplaza:

```typescript
const formId = import.meta.env.VITE_FORMSPREE_FORM_ID || "YOUR_FORM_ID";
```

Por:

```typescript
const formId = import.meta.env.VITE_FORMSPREE_FORM_ID || "tu_form_id_aqui";
```

### 4. Verificar configuración

1. En Formspree, ve a la configuración del formulario
2. En "Settings" → "Email Settings":
   - Confirma que el email de destino es `info@dogmacode.com`
   - Activa "Auto-Reply" si quieres que se envíe una confirmación automática
3. En "Settings" → "Spam Filtering":
   - Activa "Honeypot" para prevenir spam
   - Activa "reCAPTCHA" si quieres protección extra

### 5. Configuraciones adicionales (Opcional)

#### Auto-Reply Template

Puedes configurar un mensaje automático que se envía a quien llena el formulario:

```
¡Gracias por contactarnos!

Hemos recibido tu mensaje y nos pondremos en contacto contigo pronto.

Equipo Qualyzer
info@dogmacode.com
```

#### Webhook (Avanzado)

Si tienes un sistema propio, puedes configurar un webhook para recibir los datos en tiempo real.

## Ventajas de Formspree

- ✅ Configuración muy simple
- ✅ No requiere backend propio
- ✅ Protección contra spam incluida
- ✅ Estadísticas de envíos
- ✅ Gratis hasta 50 envíos/mes
- ✅ Funciona inmediatamente

## Límites del plan gratuito

- 50 envíos por mes
- Marca "Powered by Formspree" (se puede quitar en planes pagos)
- No se puede personalizar completamente el email

## ¿Problema con la configuración?

Si tienes problemas, el formulario usará automáticamente el método `mailto:` como fallback, que abrirá el cliente de email predeterminado del usuario.

## Testear el formulario

1. Llena el formulario en tu web
2. Verifica que llegue el email a `info@dogmacode.com`
3. Revisa en Formspree dashboard las estadísticas de envío
