export interface Payment {
  id: string;
  leadId: string;
  amount: number;
  paymentMethod: string;
  transactionId?: string;
  paymentDate: Date;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  receiptUrl?: string;
}
