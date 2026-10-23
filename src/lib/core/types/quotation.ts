export interface QuotationItem {
  id: string;
  serviceId: string;
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Quotation {
  id: string;
  leadId: string;
  items: QuotationItem[];
  subtotal: number;
  discount: number;
  taxAmount: number;
  totalAmount: number;
  validUntil: Date;
  status: 'DRAFT' | 'SENT' | 'ACCEPTED' | 'REJECTED';
  createdAt: Date;
  updatedAt: Date;
}
