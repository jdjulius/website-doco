# ⭐ Configuración de EmailJS para el Formulario de Contacto

Esta es la configuración recomendada para que el formulario envíe correos automáticamente a `info@dogmacode.com`.

## Pasos Rápidos:

### 1. Crear cuenta en EmailJS

1. Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
2. Regístrate con tu email
3. Verifica tu cuenta por email

### 2. Configurar servicio de email

1. En el dashboard, ve a **"Email Services"**
2. Haz clic en **"Add New Service"**
3. Selecciona tu proveedor (Gmail recomendado):
   - **Gmail**: Más fácil, usa tu cuenta de Google
   - **Outlook**: Si usas Hotmail/Outlook
   - **SMTP**: Para otros proveedores
4. Sigue las instrucciones para conectar tu cuenta
5. **Copia el Service ID** (ejemplo: `service_abc123`)

### 3. Crear template de email

1. Ve a **"Email Templates"**
2. Haz clic en **"Create New Template"**
3. Configura el template así:

   **To Email:** `info@dogmacode.com`

   **Subject:** `{{subject}}`

   **Content (HTML):**

   ```html
   <h2>Nuevo contacto desde la web</h2>

   <p><strong>Nombre:</strong> {{from_name}}</p>
   <p><strong>Email:</strong> {{from_email}}</p>
   <p><strong>Teléfono:</strong> {{phone}}</p>
   <p><strong>Plan de interés:</strong> {{plan}}</p>

   <h3>Mensaje:</h3>
   <p>{{message}}</p>

   <hr />
   <p>
     <em
       >Este mensaje fue enviado desde el formulario de contacto de la web.</em
     >
   </p>
   ```

4. Guarda el template y **copia el Template ID** (ejemplo: `template_xyz789`)

### 4. Obtener Public Key

1. Ve a **"Account"** → **"General"**
2. Encuentra **"Public Key"** y cópiala (ejemplo: `abc123xyz`)

### 5. Configurar en tu proyecto

#### Opción A: Variables de entorno (Recomendado)

1. Copia el archivo `.env.example` a `.env`:

   ```bash
   cp .env.example .env
   ```

2. Edita el archivo `.env` con tus credenciales:
   ```
   VITE_EMAILJS_SERVICE_ID=service_abc123
   VITE_EMAILJS_TEMPLATE_ID=template_xyz789
   VITE_EMAILJS_PUBLIC_KEY=abc123xyz
   ```

#### Opción B: Editar directamente el código

En `src/services/emailService.ts`, reemplaza las líneas 4-6:

```typescript
const EMAILJS_SERVICE_ID = "service_abc123";
const EMAILJS_TEMPLATE_ID = "template_xyz789";
const EMAILJS_PUBLIC_KEY = "abc123xyz";
```

### 6. Probar el formulario

1. Ejecuta tu aplicación: `npm run dev`
2. Llena el formulario de contacto
3. Verifica que llegue el email a `info@dogmacode.com`
4. Revisa la consola del navegador para ver los logs

## Límites del plan gratuito

- ✅ 200 emails por mes gratis
- ✅ Soporte completo de plantillas
- ✅ Sin marca de agua
- ✅ Estadísticas básicas

## Solución de problemas

### Error: "Service ID not found"

- Verifica que el Service ID esté correcto
- Asegúrate de que el servicio esté activo en EmailJS

### Error: "Template not found"

- Verifica que el Template ID esté correcto
- Asegúrate de que el template esté guardado

### Error: "Public key not found"

- Verifica que la Public Key esté correcta
- Asegúrate de que esté en Account → General

### El email no llega

- Revisa la carpeta de spam
- Verifica que el email de destino esté correcto en el template
- Revisa las estadísticas en el dashboard de EmailJS

## Configuración de Gmail (Recomendado)

Si usas Gmail:

1. En EmailJS, selecciona **"Gmail"** como servicio
2. Autoriza el acceso a tu cuenta de Gmail
3. Los emails se enviarán desde tu cuenta de Gmail a `info@dogmacode.com`

## Ventajas de EmailJS

- ✅ Configuración rápida
- ✅ Funciona desde el frontend
- ✅ Plantillas personalizables
- ✅ Estadísticas detalladas
- ✅ Soporte para múltiples servicios de email
- ✅ 200 emails gratis por mes

## Pasos para configurar EmailJS:

### 1. Crear cuenta en EmailJS

1. Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
2. Crea una cuenta gratuita
3. Verifica tu email

### 2. Configurar un servicio de email

1. En el dashboard, ve a "Email Services"
2. Añade un nuevo servicio (Gmail, Outlook, etc.)
3. Configura el servicio con las credenciales del email desde donde quieres enviar
4. Copia el **Service ID**

### 3. Crear un template de email

1. Ve a "Email Templates"
2. Crea un nuevo template
3. Configura el template con estas variables:

   ```
   To: {{to_email}}
   From: {{from_email}}
   Subject: {{subject}}

   Nuevo contacto desde la página web:

   Nombre: {{from_name}}
   Email: {{from_email}}
   Teléfono: {{phone}}
   Plan de interés: {{plan}}

   Mensaje:
   {{message}}
   ```

4. Copia el **Template ID**

### 4. Obtener la Public Key

1. Ve a "Account" → "General"
2. Copia la **Public Key**

### 5. Actualizar la configuración

En el archivo `src/services/emailService.ts`, reemplaza estas variables:

```typescript
const EMAILJS_SERVICE_ID = "tu_service_id_aqui";
const EMAILJS_TEMPLATE_ID = "tu_template_id_aqui";
const EMAILJS_PUBLIC_KEY = "tu_public_key_aqui";
```

## Alternativa: Usar un backend propio

Si prefieres usar tu propio servidor, puedes:

1. Crear un endpoint `/api/contact` en tu backend
2. Usar `sendContactEmailViaAPI` en lugar de `sendContactEmail`
3. Configurar un servicio como Nodemailer en tu servidor

## Variables de entorno (Recomendado)

Para mayor seguridad, puedes usar variables de entorno:

```typescript
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
```

Y crear un archivo `.env` en la raíz del proyecto:

```
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

## Notas importantes

- EmailJS tiene un límite de 200 emails gratis por mes
- Para mayor volumen, considera usar un backend propio con servicios como SendGrid, Mailgun, etc.
- Los emails se enviarán a `info@dogmacode.com` como está configurado
