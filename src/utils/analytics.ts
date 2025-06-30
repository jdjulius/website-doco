// src/utils/analytics.ts
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Reemplaza 'G-XXXXXXXXXX' con tu ID real de Google Analytics 4
export const GA_TRACKING_ID = 'G-2T2F8VN1LG';

// Inicializar Google Analytics
export const initGA = () => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_TRACKING_ID, {
      // Configuraciones opcionales
      send_page_view: true,
      cookie_flags: 'SameSite=None;Secure',
    });
  }
};

// Trackear página vista
export const trackPageView = (url: string, title?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_path: url,
      page_title: title,
    });
  }
};

// Trackear eventos personalizados
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Eventos específicos para el negocio
export const trackFormSubmission = (formType: string, planType?: string) => {
  trackEvent('form_submit', 'engagement', formType, 1);
  if (planType) {
    trackEvent('plan_interest', 'conversion', planType, 1);
  }
};

export const trackSectionView = (sectionName: string) => {
  trackEvent('section_view', 'engagement', sectionName, 1);
};

export const trackButtonClick = (buttonName: string, location: string) => {
  trackEvent('button_click', 'interaction', `${buttonName}_${location}`, 1);
};

export const trackServiceInterest = (serviceName: string) => {
  trackEvent('service_interest', 'engagement', serviceName, 1);
};

export const trackWhatsAppClick = () => {
  trackEvent('whatsapp_click', 'contact', 'whatsapp_button', 1);
};

export const trackEmailClick = () => {
  trackEvent('email_click', 'contact', 'email_link', 1);
};

export const trackPortfolioView = (projectName: string) => {
  trackEvent('portfolio_view', 'engagement', projectName, 1);
};
