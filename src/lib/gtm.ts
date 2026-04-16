// Google Tag Manager event tracking utilities

declare global {
  interface Window {
    dataLayer: any[];
  }
}

export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...eventParams,
    });
  }
};

// Specific event trackers
export const trackButtonClick = (buttonName: string, location: string) => {
  trackEvent('button_click', {
    button_name: buttonName,
    location: location,
  });
};

export const trackFormStart = (formName: string) => {
  trackEvent('form_start', {
    form_name: formName,
  });
};

export const trackFormSubmit = (formName: string, hasProject: string) => {
  trackEvent('form_submit', {
    form_name: formName,
    has_project: hasProject,
  });
};

export const trackFormFieldInteraction = (fieldName: string) => {
  trackEvent('form_field_interaction', {
    field_name: fieldName,
  });
};

export const trackWhatsAppClick = (source: string) => {
  trackEvent('whatsapp_click', {
    source: source,
  });
};

export const trackPhoneClick = (source: string) => {
  trackEvent('phone_click', {
    source: source,
  });
};

export const trackNavigation = (section: string) => {
  trackEvent('navigation_click', {
    section: section,
  });
};
