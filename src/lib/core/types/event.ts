import { EventStatus } from '../enums';

export interface Event {
  id: string;
  leadId: string;
  title: string;
  eventType: string;
  eventDate: Date;
  venue?: string;
  status: EventStatus;
  coordinatorId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
