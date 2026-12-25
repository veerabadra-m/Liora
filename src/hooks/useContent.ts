import { services, galleryImages, testimonials, salonSettings } from '@/services/content';

export function useServices() {
  return { services, loading: false, error: false };
}

export function useGallery() {
  return { images: galleryImages, loading: false, error: false };
}

export function useTestimonials() {
  return { testimonials, loading: false };
}

export function useSalonSettings() {
  return { settings: salonSettings, loading: false };
}
