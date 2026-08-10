export const SERVICES_CATEGORIES = [
  { id: 'haircuts', name: 'Haircuts & Styling', icon: 'Scissors' },
  { id: 'beards', name: 'Shaves & Beards', icon: 'Flame' },
  { id: 'combos', name: 'Signature Combos', icon: 'Sparkles' },
  { id: 'treatments', name: 'Hair & Skin Care', icon: 'Smile' },
];

export const SERVICES_DATA = {
  haircuts: [
  {
    id: 'hc-1',
    name: 'Classic Gentleman Cut',
    price: 35,
    duration: '30 min',
    desc: 'A precision clipper and scissor haircut tailored to the client, finished with professional styling.'
  },
  {
    id: 'hc-2',
    name: 'Signature Fade',
    price: 40,
    duration: '45 min',
    desc: 'A detailed fade with seamless transitions, clean edges, and professional styling.'
  },
  {
    id: 'hc-3',
    name: 'Buzz Cut & Lineup',
    price: 25,
    duration: '20 min',
    desc: 'A clean, low-maintenance cut with precise neckline and hairline detailing.'
  },
  {
    id: 'hc-4',
    name: 'Long Hair Styling & Cut',
    price: 50,
    duration: '60 min',
    desc: 'A tailored scissor cut for medium to long hair with layering, texturizing, and styling.'
  },
],

beards: [
  {
    id: 'bd-1',
    name: 'Royal Hot Towel Shave',
    price: 35,
    duration: '40 min',
    desc: 'A traditional straight-razor shave with a relaxing hot-towel treatment and soothing finish.'
  },
  {
    id: 'bd-2',
    name: 'Beard Trim & Sculpt',
    price: 30,
    duration: '30 min',
    desc: 'Precision beard shaping with tailored length, clean cheek and neckline detailing, and conditioning.'
  },
  {
    id: 'bd-3',
    name: 'Mustache Styling & Trim',
    price: 15,
    duration: '15 min',
    desc: 'Detailed mustache trimming and shaping finished with professional styling product.'
  },
],

combos: [
  {
    id: 'cb-1',
    name: 'The Royal Treatment',
    price: 65,
    duration: '75 min',
    desc: 'A complete grooming experience combining a premium haircut with a hot-towel shave or beard treatment.'
  },
  {
    id: 'cb-2',
    name: 'The Executive Package',
    price: 85,
    duration: '90 min',
    desc: 'A premium haircut and beard treatment combined with a refreshing facial treatment and relaxing finish.'
  },
  {
    id: 'cb-3',
    name: 'Father & Son Duo',
    price: 55,
    duration: '60 min',
    desc: 'A convenient grooming package designed for two guests booking their services together.'
  },
],

treatments: [
  {
    id: 'tr-1',
    name: 'Charcoal Face Mask',
    price: 20,
    duration: '20 min',
    desc: 'A deep-cleansing facial treatment designed to refresh and revitalize the skin.'
  },
  {
    id: 'tr-2',
    name: 'Premium Scalp Treatment',
    price: 25,
    duration: '20 min',
    desc: 'A relaxing scalp massage and conditioning treatment designed to leave hair and scalp refreshed.'
  },
  {
    id: 'tr-3',
    name: 'Nose & Ear Waxing',
    price: 15,
    duration: '15 min',
    desc: 'A quick and professional grooming treatment for unwanted hair around the ears and nostrils.'
  },
],
};

export const BARBERS_DATA = [
  {
    id: 'barber-1',
    name: 'James Carter',
    role: 'Master Barber & Founder',
    rating: 4.9,
    reviewsCount: 342,
    specialty: 'Classic Cuts & Razor Shaves',
    experience: '12 Years',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    bio: 'james founded Aurelius Grooming Premium Barbershop & Grooming Studio in 2018 with a vision to preserve traditional barbering culture while infusing modern premium hospitality.',
    availableDays: [1, 2, 3, 4, 5], // Mon-Fri
  },
  {
    id: 'barber-2',
    name: 'Daniel Brooks',
    role: 'Senior Hair Stylist',
    rating: 4.8,
    reviewsCount: 218,
    specialty: 'Modern Fades & Texturized Styling',
    experience: '8 Years',
   avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    bio: 'Daniel is an award-winning stylist specializing in high-contrast fades and advanced scissors work. He keeps his eye on the latest global trends.',
    availableDays: [2, 3, 4, 5, 6], // Tue-Sat
  },
  {
    id: 'barber-3',
    name: 'Michael Hayes',
    role: 'Beard Artisan',
    rating: 4.9,
    reviewsCount: 189,
    specialty: 'Beard Sculpting & Straight Razors',
    experience: '6 Years',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    bio: 'Michael treats beard sculpting as fine art. His legendary straight-razor lineup skills and signature hot-towel sequences are highly requested.',
    availableDays: [0, 1, 4, 5, 6], // Sun, Mon, Thu, Fri, Sat
  },
  {
    id: 'barber-4',
    name: 'Alex Morgan',
    role: 'Junior Barber & Colorist',
    rating: 4.7,
    reviewsCount: 95,
    specialty: 'Creative Cuts & Hair Dyeing',
    experience: '4 Years',
   avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=150',
    bio: 'Alex is a dynamic stylist known for his high-energy approach and expertise in bold modern coloring, highlights, and trendy crop cuts. Perfect for experimental looks.',
    availableDays: [1, 2, 5, 6], // Mon, Tue, Fri, Sat
  },
];

export const GALLERY_DATA = [
  {
    id: 'g-1',
    title: 'Premium Grooming Studio',
    category: 'shop',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
    desc: 'A refined grooming environment designed for comfort and premium service.'
  },
  {
    id: 'g-2',
    title: 'Precision Fade',
    category: 'cuts',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800',
    desc: 'A clean, detailed fade finished with precise edges and professional styling.'
  },
  {
    id: 'g-3',
    title: 'Traditional Shave',
    category: 'shaves',
    image: 'https://images.unsplash.com/photo-1593702295094-aea22597af65?auto=format&fit=crop&q=80&w=800',
    desc: 'A classic hot-towel grooming experience with attention to every detail.'
  },
  {
    id: 'g-4',
    title: 'Beard Sculpting',
    category: 'beards',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=800',
    desc: 'Precision beard shaping with clean lines and a polished finish.'
  },
  {
    id: 'g-5',
    title: 'Classic Styling',
    category: 'cuts',
    image: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&q=80&w=800',
    desc: 'Timeless styling finished with professional grooming products.'
  },
  {
    id: 'g-6',
    title: 'Luxury Grooming Lounge',
    category: 'shop',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800',
    desc: 'A comfortable and sophisticated space for a premium grooming experience.'
  }
];

export const REVIEWS_DATA = [
  {
    id: 'r-1',
    name: 'Ryan Mitchell',
    rating: 5,
    date: '2 weeks ago',
    text: 'Best haircut experience I have ever had. The attention to detail Marcus provides is outstanding. The hot towel and neck massage at the end was pure bliss. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    service: 'Classic Gentleman Cut'
  },
  {
    id: 'r-2',
    name: 'Daniel Cooper',
    rating: 5,
    date: '1 month ago',
    text: 'Daniel Brooks is an absolute genius with fades. I have struggled to find a barber who gets my style, but she nailed it instantly. The shop is incredibly clean and beautiful.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    service: 'Signature Fade'
  },
  {
    id: 'r-3',
    name: 'Jason Williams',
    rating: 5,
    date: '3 days ago',
    text: 'The Executive Package is worth every single penny. Michael Hayes sculpted my beard to absolute perfection. The charcoal mask left my face feeling brand new.',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=150',
    service: 'The Executive Package'
  }
];

export const CONTACT_INFO = {
  address: '123 Main Street, Downtown',
  phone: '+1 (000) 000-0000',
  email: 'hello@example.com',
  workingHours: [
    { day: 'Monday - Friday', hours: '09:00 AM - 08:00 PM' },
    { day: 'Saturday', hours: '09:00 AM - 06:00 PM' },
    { day: 'Sunday', hours: '10:00 AM - 04:00 PM' }
  ],
  socials: [
    { name: 'Instagram', url: '#', icon: 'Instagram' },
    { name: 'Facebook', url: '#', icon: 'Facebook' },
    { name: 'Yelp', url: '#', icon: 'Star' }
  ]
};
