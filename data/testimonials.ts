export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: string;
  project?: string;
};

// Keep empty until real client or team testimonials are verified and added
export const testimonials: Testimonial[] = [];
