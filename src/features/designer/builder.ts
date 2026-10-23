import { Service } from '@haniis/core';

export interface SelectedService extends Service {
  quantity?: number;
  estimatedPrice?: number;
}

export interface PackageEstimate {
  subtotal: number;
  estimatedTax: number;
  total: number;
  isEstimate: boolean;
}

export function calculatePackageEstimate(services: SelectedService[]): PackageEstimate {
  const subtotal = services.reduce((acc, service) => {
    const qty = service.quantity || 1;
    const price = service.estimatedPrice || 0;
    return acc + (qty * price);
  }, 0);

  const estimatedTax = subtotal * 0.18; // Assuming 18% GST

  return {
    subtotal,
    estimatedTax,
    total: subtotal + estimatedTax,
    isEstimate: true
  };
}
