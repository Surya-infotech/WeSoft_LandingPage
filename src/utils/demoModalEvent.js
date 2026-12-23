export const DEMO_MODAL_EVENT = 'savoryops:open-demo-modal';

export const openDemoRequestModal = (source = 'landing_page') => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DEMO_MODAL_EVENT, { detail: { source } }));
  }
};
