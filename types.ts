export interface Tour {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  price: number;
  duration: string;
  difficulty: 'Легкий' | 'Средний' | 'Сложный';
  image: string;
  location: string;
  included: string[];
  dates: TourDate[];
}

export interface TourDate {
  date: string; // ISO string YYYY-MM-DD
  status: 'available' | 'booked' | 'limited';
  spotsLeft: number;
}

export interface BookingDetails {
  tourId: string;
  date: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
