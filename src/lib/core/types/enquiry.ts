import { LeadStatus, PaymentStatus } from '../enums';
import { BudgetInput } from './budget';

export interface Enquiry {
  leadId: string;
  customerName: string;
  phone: string;
  email?: string;
  whatsapp?: string;
  eventType: string;
  eventDate?: string | Date;
  location?: string;
  guestCount?: number;
  budget?: BudgetInput;
  selectedServices: string[];
  packageId?: string;
  packageName?: string;
  packageStartingPrice?: number;
  requirements?: string;
  assignedStaff?: string;
  followUpDate?: string | Date;
  notes?: string;
  quoteAmount?: number;
  paymentStatus?: PaymentStatus;
  bookingStatus?: LeadStatus; // or leadStatus
  createdAt: Date;
  updatedAt: Date;
}
