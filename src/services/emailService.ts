import emailjs from '@emailjs/browser';

// Configuración de EmailJS - Reemplaza con tus credenciales reales
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

// Debug: Mostrar estado de configuración
console.log('🔧 Estado de configuración EmailJS:', {
  serviceConfigured: EMAILJS_SERVICE_ID !== 'your_service_id',
  templateConfigured: EMAILJS_TEMPLATE_ID !== 'your_template_id',
  keyConfigured: EMAILJS_PUBLIC_KEY !== 'your_public_key'
});

export interface ContactFormData {
  nombre: string;
  email: string;
  telefono: string;
  tipoPlan: string;
  mensaje: string;
}

// Opción 1: Usando Formspree (Recomendado)
export const sendContactEmailFormspree = async (formData: ContactFormData): Promise<boolean> => {
  try {
    const formId = import.meta.env.VITE_FORMSPREE_FORM_ID || 'YOUR_FORM_ID';
    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        name: formData.nombre,
        phone: formData.telefono,
        plan: formData.tipoPlan,
        message: formData.mensaje,
        _replyto: formData.email,
        _subject: `Nuevo contacto desde la web - ${formData.tipoPlan}`,
      }),
    });

    if (response.ok) {
      console.log('Email enviado exitosamente via Formspree');
      return true;
    } else {
      console.error('Error en Formspree:', response.status);
      return false;
    }
  } catch (error) {
    console.error('Error al enviar email via Formspree:', error);
    return false;
  }
};

// Opción 2: Envío directo con mailto (fallback)
export const sendContactEmailMailto = (formData: ContactFormData): boolean => {
  try {
    const subject = encodeURIComponent(`Nuevo contacto desde la web - ${formData.tipoPlan}`);
    const body = encodeURIComponent(`
Nuevo contacto desde la página web:

Nombre: ${formData.nombre}
Email: ${formData.email}
Teléfono: ${formData.telefono}
Plan de interés: ${formData.tipoPlan}

Mensaje:
${formData.mensaje}
    `);
    
    const mailtoLink = `mailto:info@dogmacode.com?subject=${subject}&body=${body}`;
    window.open(mailtoLink);
    return true;
  } catch (error) {
    console.error('Error al crear enlace mailto:', error);
    return false;
  }
};

// Función alternativa usando fetch para un endpoint propio
export const sendContactEmailViaAPI = async (formData: ContactFormData): Promise<boolean> => {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        to: 'info@dogmacode.com',
      }),
    });

    if (!response.ok) {
      throw new Error('Error en el servidor');
    }

    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error('Error al enviar email via API:', error);
    return false;
  }
};

// Función principal usando EmailJS como primera opción
export const sendContactEmail = async (formData: ContactFormData): Promise<boolean> => {
  try {
    // Opción 1: EmailJS (Principal)
    if (EMAILJS_SERVICE_ID !== 'your_service_id' && 
        EMAILJS_TEMPLATE_ID !== 'your_template_id' && 
        EMAILJS_PUBLIC_KEY !== 'your_public_key') {
      
      console.log('Enviando email con EmailJS...');
      
      const templateParams = {
        to_email: 'info@dogmacode.com',
        from_name: formData.nombre,
        from_email: formData.email,
        phone: formData.telefono,
        plan: formData.tipoPlan,
        message: formData.mensaje,
        subject: `Nuevo contacto desde la web - ${formData.tipoPlan}`,
      };

      try {
        const result = await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          EMAILJS_PUBLIC_KEY
        );
        
        if (result.status === 200) {
          console.log('Email enviado exitosamente via EmailJS');
          return true;
        }
      } catch (emailError) {
        console.error('Error con EmailJS:', emailError);
        throw emailError; // Re-lanzar para activar el fallback
      }
    } else {
      console.log('EmailJS no está configurado correctamente');
    }

    // Opción 2: Fallback con Formspree (si está configurado)
    if (import.meta.env.VITE_FORMSPREE_FORM_ID && import.meta.env.VITE_FORMSPREE_FORM_ID !== 'YOUR_FORM_ID') {
      console.log('Intentando fallback con Formspree...');
      const formspreeResult = await sendContactEmailFormspree(formData);
      if (formspreeResult) {
        return true;
      }
    }

    // Opción 3: Fallback final con mailto
    console.log('Usando fallback mailto...');
    return sendContactEmailMailto(formData);

  } catch (error) {
    console.error('Error general al enviar email:', error);
    console.log('Usando fallback mailto...');
    return sendContactEmailMailto(formData);
  }
};
