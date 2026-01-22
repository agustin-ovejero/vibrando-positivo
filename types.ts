
export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface CartItem extends Service {
  quantity: number;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  role: string;
}

export interface FormData {
  name: string;
  email: string;
  message: string;
}
