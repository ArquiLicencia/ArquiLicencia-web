
export const pushToDataLayer = (event: string, data?: any) => {
  const windowObj = window as any;
  windowObj.dataLayer = windowObj.dataLayer || [];
  windowObj.dataLayer.push({
    event,
    ...data
  });
};

export const trackWhatsAppClick = () => {
  const windowObj = window as any;
  windowObj.dataLayer = windowObj.dataLayer || [];
  windowObj.dataLayer.push({
    event: 'conversion_whatsapp_click',
    conversion_type: 'whatsapp',
    page_path: window.location.pathname
  });

  if (typeof windowObj.gtag === 'function') {
    windowObj.gtag('event', 'conversion_whatsapp_click', {
      event_category: 'conversion',
      event_label: 'whatsapp',
      page_path: window.location.pathname
    });
  }
};

export const trackPhoneClick = () => {
  const windowObj = window as any;
  windowObj.dataLayer = windowObj.dataLayer || [];
  windowObj.dataLayer.push({
    event: 'conversion_phone_click',
    conversion_type: 'phone',
    page_path: window.location.pathname
  });

  if (typeof windowObj.gtag === 'function') {
    windowObj.gtag('event', 'conversion_phone_click', {
      event_category: 'conversion',
      event_label: 'phone',
      page_path: window.location.pathname
    });
  }
};

export const trackFormSubmit = () => {
  const windowObj = window as any;
  windowObj.dataLayer = windowObj.dataLayer || [];
  windowObj.dataLayer.push({
    event: 'conversion_form_submit',
    conversion_type: 'contact_form',
    page_path: window.location.pathname
  });

  if (typeof windowObj.gtag === 'function') {
    windowObj.gtag('event', 'conversion_form_submit', {
      event_category: 'conversion',
      event_label: 'contact_form',
      page_path: window.location.pathname
    });
  }
};

export const trackPageView = (pageTitle: string = document.title) => {
  const windowObj = window as any;
  windowObj.dataLayer = windowObj.dataLayer || [];
  windowObj.dataLayer.push({
    event: 'page_view',
    page_path: window.location.pathname,
    page_title: pageTitle
  });
};

