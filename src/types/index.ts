
export interface Subscription {
  id: string;
  courseId: string;
  courseName: string;
  courseImage: string;
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
  paymentId: string | null;
  amount: string;
  paymentMethod: 'Stripe' | 'JazzCash' | 'EasyPaisa' | 'Free';
}
