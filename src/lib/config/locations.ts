export interface Location {
  id: string;
  name: string;
  state: string;
  isPrimary: boolean;
}

export const SUPPORTED_STATES = [
  'Telangana',
  'Andhra Pradesh'
] as const;

export const SUPPORTED_LOCATIONS: Location[] = [
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', isPrimary: true },
  { id: 'secunderabad', name: 'Secunderabad', state: 'Telangana', isPrimary: false },
  { id: 'warangal', name: 'Warangal', state: 'Telangana', isPrimary: false },
  { id: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', isPrimary: false },
  { id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', isPrimary: false }
];
