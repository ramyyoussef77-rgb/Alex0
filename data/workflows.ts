import { HistoricalPlace, Event, Service, NewsItem } from '../types';

export const historicalPlaces: HistoricalPlace[] = [
  {
    name: { en: 'Bibliotheca Alexandrina', ar: 'مكتبة الإسكندرية' },
    coords: [31.2089, 29.9092],
    desc: { en: 'Modern library and cultural center commemorating the ancient Library of Alexandria.', ar: 'مكتبة حديثة ومركز ثقافي لإحياء ذكرى مكتبة الإسكندرية القديمة.' },
    photo: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop'
  },
  {
    name: { en: 'Qaitbay Citadel', ar: 'قلعة قايتباي' },
    coords: [31.2139, 29.8856],
    desc: { en: '15th-century defensive fortress located on the Mediterranean sea coast.', ar: 'قلعة دفاعية من القرن الخامس عشر تقع على ساحل البحر المتوسط.' },
    photo: 'https://images.unsplash.com/photo-1573843983-89d56cabb4d4?q=80&w=1974&auto=format&fit=crop'
  }
];

export const events: Event[] = [
  {
    title: { en: 'Alex Runners Marathon', ar: 'ماراثون عدائيو الإسكندرية' },
    date: '2025-09-27',
    neighborhood: 'Montaza',
    type: 'Sports'
  },
  {
    title: { en: 'Cultural Heritage Tour', ar: 'جولة التراث الثقافي' },
    date: '2025-10-15',
    neighborhood: 'Central',
    type: 'Cultural'
  }
];

export const services: Service[] = [
  {
    type: 'hospital',
    name: 'Alexandria Medical Center',
    addr: 'Road 14 May, Semouha',
    coords: [31.2015, 29.9478],
    phone: '03-4207243'
  },
  {
    type: 'pharmacy',
    name: 'El-Montaza Pharmacy',
    addr: 'Montaza District',
    coords: [31.2856, 30.0167],
    phone: '03-5861234'
  }
];

export const news: NewsItem[] = [
  {
    title: { en: 'Cafe Centennial Celebration', ar: 'الذكرى المئوية للمقهى' },
    date: '2025-09-20',
    summary: { en: '100 years of memories and community stories.', ar: 'مئة عام من الذكريات وقصص المجتمع.' },
    image: 'https://images.unsplash.com/photo-1509042239860-f550de710001?q=80&w=1935&auto=format&fit=crop'
  },
  {
    title: { en: 'Library Manuscript Exhibition', ar: 'معرض مخطوطات المكتبة' },
    date: '2025-09-22',
    summary: { en: 'A rare collection of ancient manuscripts is now on display.', ar: 'مجموعة نادرة من المخطوطات القديمة معروضة الآن.' },
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop'
  }
];
