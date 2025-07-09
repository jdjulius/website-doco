# 📧 Configuración Rápida de Email para Contacto

## Estado Actual

✅ **Sistema configurado**: El formulario está listo para enviar emails a `info@dogmacode.com`  
⚠️ **Activación pendiente**: Necesitas configurar un proveedor de email (EmailJS o Formspree)

## Opciones de Configuración

### Opción 1: EmailJS (Recomendado)
- ✅ **200 emails gratis/mes**
- ✅ **Configuración completa en frontend**
- ✅ **Plantillas personalizables**

**Pasos rápidos:**
1. Ve a [EmailJS.com](https://www.emailjs.com/) y crea una cuenta
2. Configura un servicio (Gmail recomendado)
3. Crea un template con destino `info@dogmacode.com`
4. Copia las credenciales al archivo `.env`

Ver: `EMAILJS_SETUP.md` para instrucciones detalladas.

### Opción 2: Formspree (Más Simple)
- ✅ **50 emails gratis/mes**
- ✅ **Configuración en 2 minutos**
- ✅ **Sin programación backend**

**Pasos rápidos:**
1. Ve a [Formspree.io](https://formspree.io/) y crea una cuenta
2. Crea un form con email `info@dogmacode.com`
3. Copia el Form ID al archivo `.env`

Ver: `FORMSPREE_SETUP.md` para instrucciones detalladas.

## ¿Qué pasa sin configuración?

Sin configurar ningún proveedor, el formulario:
- Abrirá el cliente de email predeterminado del usuario
- Pre-llenará el email con los datos del formulario
- El usuario tendrá que enviar manualmente

## Configuración en .env

```bash
# Para EmailJS
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key

# O para Formspree
VITE_FORMSPREE_FORM_ID=tu_form_id
```

## Probar la configuración

1. Ejecuta: `npm run dev`
2. Llena el formulario de contacto
3. Verifica que llegue el email a `info@dogmacode.com`

## Emails de destino configurados

📧 **Email principal**: `info@dogmacode.com`  
📋 **Campos capturados**: Nombre, Email, Teléfono, Plan, Mensaje  
🎯 **Asunto**: "Nuevo contacto desde la web - [Plan seleccionado]"
