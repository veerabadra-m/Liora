export const WHATSAPP_NUMBER = '919947596027';

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const bookingMessage = (opts: {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  notes?: string;
}) => {
  const lines = [
    'Hello LIORA! I would like to book an appointment.',
    '',
    opts.name && `Name: ${opts.name}`,
    opts.phone && `Phone: ${opts.phone}`,
    opts.service && `Service: ${opts.service}`,
    opts.date && `Preferred date: ${opts.date}`,
    opts.notes && `Notes: ${opts.notes}`,
  ].filter(Boolean) as string[];
  return lines.join('\n');
};

export interface Service {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  long_description: string;
  image_url: string;
  duration: string;
  price_note: string;
  is_bridal: boolean;
  featured: boolean;
}

export interface GalleryImage {
  url: string;
  title: string;
  category: 'Bridal' | 'Makeup' | 'Hair Styling' | 'Skincare' | 'Salon';
}

export interface Testimonial {
  customer_name: string;
  review: string;
  rating: number;
  photo_url: string;
}

export interface BusinessHour {
  days: string;
  hours: string;
}

export const services: Service[] = [
  {
    slug: 'bridal-makeup',
    name: 'Bridal Makeup',
    tagline: 'Your unforgettable glow',
    description: 'Signature bridal artistry for your most photographed day.',
    long_description:
      'Our signature bridal experience begins with a personal consultation where we understand your vision, your outfit and your story. On the day, we craft a luminous, long-wearing look — flawless base, expressive eyes and a finish that photographs beautifully from every angle. Trial sessions, premium products and calm, unhurried care are all part of the experience.',
    image_url: 'https://images.pexels.com/photos/12959296/pexels-photo-12959296.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '3 - 4 hours',
    price_note: 'Price on consultation',
    is_bridal: true,
    featured: true,
  },
  {
    slug: 'engagement-makeup',
    name: 'Engagement Makeup',
    tagline: 'Radiance for the ring moment',
    description: 'Soft, romantic glamour for your engagement ceremony.',
    long_description:
      'A look that celebrates the promise of a new chapter. We create soft romantic glamours — dewy skin, gentle contours and eyes that sparkle — balanced perfectly with your outfit and jewellery. Ideal for engagements, roka ceremonies and ring ceremonies.',
    image_url: 'https://images.pexels.com/photos/9157350/pexels-photo-9157350.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '2 - 3 hours',
    price_note: 'Price on consultation',
    is_bridal: true,
    featured: false,
  },
  {
    slug: 'party-makeup',
    name: 'Party Makeup',
    tagline: 'Evenings, elevated',
    description: 'Polished, camera-ready looks for every celebration.',
    long_description:
      'From cocktail evenings to festive gatherings, our party makeup is designed to last through every photograph and dance floor. Choose from soft glam to bold statement looks, always tailored to your features and comfort.',
    image_url: 'https://images.pexels.com/photos/39184008/pexels-photo-39184008.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '60 - 90 minutes',
    price_note: 'From entry-level pricing',
    is_bridal: false,
    featured: false,
  },
  {
    slug: 'hair-styling',
    name: 'Hair Styling',
    tagline: 'Sculpted with intention',
    description: 'Cuts, blowouts, updos and styles that move with you.',
    long_description:
      'Precision cuts, glossy blowouts, elegant updos and occasion styling. Every appointment begins with a consultation on face shape, hair texture and lifestyle, so your style feels effortlessly you long after you leave the studio.',
    image_url: 'https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '45 - 90 minutes',
    price_note: 'From entry-level pricing',
    is_bridal: false,
    featured: true,
  },
  {
    slug: 'hair-spa',
    name: 'Hair Spa',
    tagline: 'Deep restoration',
    description: 'Nourishing treatments for calm, healthy hair.',
    long_description:
      'Our hair spa rituals repair, hydrate and restore. Deep-conditioning masques, scalp massages and steam therapy work together to bring softness, strength and shine back to tired hair — a restorative pause in your week.',
    image_url: 'https://images.pexels.com/photos/7755473/pexels-photo-7755473.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '60 minutes',
    price_note: 'From entry-level pricing',
    is_bridal: false,
    featured: false,
  },
  {
    slug: 'facial-treatments',
    name: 'Facial Treatments',
    tagline: 'Skin, revealed',
    description: 'Custom facials for a rested, luminous complexion.',
    long_description:
      'From deep-cleansing classics to nutrient-rich glow facials, every treatment is selected for your skin on the day. Gentle extractions, massage and actives leave skin calm, clear and quietly luminous.',
    image_url: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '60 - 75 minutes',
    price_note: 'From entry-level pricing',
    is_bridal: false,
    featured: true,
  },
  {
    slug: 'skincare',
    name: 'Skincare',
    tagline: 'Everyday radiance',
    description: 'Advanced skincare rituals and honest guidance.',
    long_description:
      "Beyond the facial room: skin analysis, professional-grade treatments and honest home-care guidance. We build routines around your skin's real needs — barrier health, hydration and long-term radiance.",
    image_url: 'https://images.pexels.com/photos/8406612/pexels-photo-8406612.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '45 - 60 minutes',
    price_note: 'Price on consultation',
    is_bridal: false,
    featured: false,
  },
  {
    slug: 'saree-draping',
    name: 'Saree Draping',
    tagline: 'Six yards, perfected',
    description: 'Traditional and contemporary drapes, styled to you.',
    long_description:
      'Our stylists drape every style of saree — from classic Nivi to modern butterfly and pant-style drapes — with perfect pleats and pins that hold through long celebrations. Pair with hair and makeup for a complete occasion look.',
    image_url: 'https://images.pexels.com/photos/7176438/pexels-photo-7176438.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: '30 - 45 minutes',
    price_note: 'From entry-level pricing',
    is_bridal: false,
    featured: false,
  },
  {
    slug: 'pre-bridal-packages',
    name: 'Pre-Bridal Packages',
    tagline: 'The journey to the day',
    description: 'Multi-session rituals for bridal readiness.',
    long_description:
      'A curated series of sessions in the weeks before your wedding — skin programs, hair rituals, body polish and grooming — sequenced by our team so you arrive at your wedding week rested, glowing and completely ready.',
    image_url: 'https://images.pexels.com/photos/12932911/pexels-photo-12932911.jpeg?auto=compress&cs=tinysrgb&w=1200',
    duration: 'Custom program',
    price_note: 'Price on consultation',
    is_bridal: true,
    featured: false,
  },
];

export const galleryImages: GalleryImage[] = [
  { url: 'https://images.pexels.com/photos/36519701/pexels-photo-36519701.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Editorial bridal portrait', category: 'Bridal' },
  { url: 'https://images.pexels.com/photos/29368877/pexels-photo-29368877.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Classic red saree bride', category: 'Bridal' },
  { url: 'https://images.pexels.com/photos/9344528/pexels-photo-9344528.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Traditional bridal look', category: 'Bridal' },
  { url: 'https://images.pexels.com/photos/16067898/pexels-photo-16067898.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Soft-light bridal glow', category: 'Bridal' },
  { url: 'https://images.pexels.com/photos/32501704/pexels-photo-32501704.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Henna and jewellery detail', category: 'Bridal' },
  { url: 'https://images.pexels.com/photos/7514849/pexels-photo-7514849.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Eye makeup artistry', category: 'Makeup' },
  { url: 'https://images.pexels.com/photos/6954005/pexels-photo-6954005.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Studio makeup session', category: 'Makeup' },
  { url: 'https://images.pexels.com/photos/13933220/pexels-photo-13933220.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'The finishing lip', category: 'Makeup' },
  { url: 'https://images.pexels.com/photos/11041338/pexels-photo-11041338.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Salon glam session', category: 'Makeup' },
  { url: 'https://images.pexels.com/photos/8834072/pexels-photo-8834072.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Precision haircut', category: 'Hair Styling' },
  { url: 'https://images.pexels.com/photos/696285/pexels-photo-696285.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Styling in progress', category: 'Hair Styling' },
  { url: 'https://images.pexels.com/photos/3993468/pexels-photo-3993468.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Salon styling suite', category: 'Hair Styling' },
  { url: 'https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Rejuvenating facial', category: 'Skincare' },
  { url: 'https://images.pexels.com/photos/3764552/pexels-photo-3764552.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Spa mask ritual', category: 'Skincare' },
  { url: 'https://images.pexels.com/photos/8406615/pexels-photo-8406615.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Purifying treatment', category: 'Skincare' },
  { url: 'https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'The LIORA studio', category: 'Salon' },
  { url: 'https://images.pexels.com/photos/7195800/pexels-photo-7195800.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Hair spa lounge', category: 'Salon' },
  { url: 'https://images.pexels.com/photos/7750137/pexels-photo-7750137.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Daylight styling floor', category: 'Salon' },
  { url: 'https://images.pexels.com/photos/7195806/pexels-photo-7195806.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Welcome reception', category: 'Salon' },
  { url: 'https://images.pexels.com/photos/7195797/pexels-photo-7195797.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Private care suite', category: 'Salon' },
];

export const testimonials: Testimonial[] = [
  {
    customer_name: 'Demo Review — Aarushi',
    review:
      'This is sample demo content so you can see how testimonials look. Replace it with a genuine customer review in the content file.',
    rating: 5,
    photo_url: 'https://images.pexels.com/photos/1574094/pexels-photo-1574094.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    customer_name: 'Demo Review — Meera',
    review:
      'Sample testimonial text. When real reviews come in, add them here and remove the demo entries before launch.',
    rating: 5,
    photo_url: 'https://images.pexels.com/photos/11046407/pexels-photo-11046407.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    customer_name: 'Demo Review — Kavya',
    review:
      'Another sample review to demonstrate the carousel. Genuine reviews will replace these before launch.',
    rating: 5,
    photo_url: 'https://images.pexels.com/photos/10949699/pexels-photo-10949699.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
];

export const salonSettings = {
  brandName: 'LIORA',
  tagline: 'Bridal | Hair Care | Skin Care',
  description:
    'LIORA is a premium beauty parlour, bridal makeup and beauty studio dedicated to celebrating individuality and creating unforgettable experiences.',
  phone: '+91 99475 96027',
  email: 'hello@liora.example',
  address: '9 JHR Complex, Near Shoprix New Bus Stand, Payyanur - 670307',
  instagram: 'https://www.instagram.com/lioraparlour/',
  businessHours: [
    { days: 'Monday - Friday', hours: '10:00 AM - 7:00 PM' },
    { days: 'Saturday', hours: '9:00 AM - 8:00 PM' },
    { days: 'Sunday', hours: 'By appointment' },
  ] as BusinessHour[],
};

export const galleryCategories = ['All', 'Bridal', 'Makeup', 'Hair Styling', 'Skincare', 'Salon'] as const;
