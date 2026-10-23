'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { SERVICES, CELEBRATION_TYPES } from '@haniis/config';
import { formatCurrency } from '@haniis/core';
import {
  Plus,
  Trash2,
  Save,
  Loader2,
  FileText,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LineItem {
  id: string;
  service_name: string;
  description: string;
  quantity: number;
  unit_price: number;
}

interface QuotationFormProps {
  initialLeadId?: string;
  initialCustomerName?: string;
  initialCustomerPhone?: string;
  initialCustomerEmail?: string;
  initialEventType?: string;
  initialEventDate?: string;
  initialEventLocation?: string;
}

export function QuotationForm({
  initialLeadId = '',
  initialCustomerName = '',
  initialCustomerPhone = '',
  initialCustomerEmail = '',
  initialEventType = '',
  initialEventDate = '',
  initialEventLocation = '',
}: QuotationFormProps) {
  const router = useRouter();

  // Customer & Event Details
  const [customerName, setCustomerName] = React.useState(initialCustomerName);
  const [customerEmail, setCustomerEmail] = React.useState(initialCustomerEmail);
  const [customerPhone, setCustomerPhone] = React.useState(initialCustomerPhone);
  const [eventType, setEventType] = React.useState(initialEventType);
  const [eventDate, setEventDate] = React.useState(initialEventDate);
  const [eventLocation, setEventLocation] = React.useState(initialEventLocation);

  // Line items
  const [items, setItems] = React.useState<LineItem[]>([
    {
      id: 'item-1',
      service_name: 'Stage Decoration & Floral Setup',
      description: 'Thematic stage backdrop with ambient lighting',
      quantity: 1,
      unit_price: 35000,
    },
  ]);

  // Adjustments
  const [discountPercent, setDiscountPercent] = React.useState<number>(0);
  const [taxPercent, setTaxPercent] = React.useState<number>(18);
  const [advanceAmount, setAdvanceAmount] = React.useState<number>(10000);
  const [terms, setTerms] = React.useState(
    '1. 50% advance upon booking confirmation.\n2. Balance payable on the event date.\n3. Cancellation policy as per standard terms.'
  );
  const [validityDate, setValidityDate] = React.useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [notes, setNotes] = React.useState('');

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  // Calculations
  const subtotal = React.useMemo(() => {
    return items.reduce((sum, item) => sum + (item.quantity * item.unit_price || 0), 0);
  }, [items]);

  const discountAmount = React.useMemo(() => {
    return (subtotal * discountPercent) / 100;
  }, [subtotal, discountPercent]);

  const afterDiscount = subtotal - discountAmount;

  const taxAmount = React.useMemo(() => {
    return (afterDiscount * taxPercent) / 100;
  }, [afterDiscount, taxPercent]);

  const total = afterDiscount + taxAmount;
  const balanceAmount = Math.max(0, total - advanceAmount);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        service_name: '',
        description: '',
        quantity: 1,
        unit_price: 0,
      },
    ]);
  };

  const removeItem = (index: number) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof LineItem, value: any) => {
    setItems((prev) => {
      const copy = [...prev];
      const existing = copy[index];
      if (existing) {
        copy[index] = { ...existing, [field]: value };
      }
      return copy;
    });
  };

  const handleServiceSelect = (index: number, serviceId: string) => {
    const svc = SERVICES.find((s) => s.id === serviceId);
    if (svc) {
      updateItem(index, 'service_name', svc.name);
      updateItem(index, 'description', svc.description);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!customerName.trim()) {
      setErrorMessage('Please enter the customer name.');
      return;
    }

    const validItems = items.filter((i) => i.service_name.trim());
    if (validItems.length === 0) {
      setErrorMessage('Please add at least one line item with a service name.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        enquiry_id: initialLeadId || null,
        customer_name: customerName.trim(),
        customer_email: customerEmail.trim() || undefined,
        customer_phone: customerPhone.trim() || undefined,
        event_type: eventType || undefined,
        event_date: eventDate || undefined,
        event_location: eventLocation || undefined,
        subtotal,
        discount_percent: discountPercent,
        discount_amount: discountAmount,
        tax_percent: taxPercent,
        tax_amount: taxAmount,
        total,
        advance_amount: advanceAmount,
        balance_amount: balanceAmount,
        terms: terms.trim() || undefined,
        validity_date: validityDate || undefined,
        notes: notes.trim() || undefined,
        items: validItems,
      };

      const res = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to create quotation.');
      }

      router.push(`/quotations/${json.quotation.id}`);
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while creating the quotation.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto">
      {errorMessage && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-4 text-xs font-semibold text-red-800">
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Customer & Event Details Box */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4">
        <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
          1. Client &amp; Celebration Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Customer Name *
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Customer Phone
            </label>
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="10-digit mobile"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Customer Email
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="client@email.com"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Occasion
            </label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            >
              <option value="">Select Celebration</option>
              {CELEBRATION_TYPES.map((ct) => (
                <option key={ct.id} value={ct.id}>
                  {ct.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Event Date
            </label>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Location / Venue
            </label>
            <input
              type="text"
              value={eventLocation}
              onChange={(e) => setEventLocation(e.target.value)}
              placeholder="e.g. Hyderabad, Novotel"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            />
          </div>
        </div>
      </div>

      {/* Itemized Services Box */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900">2. Itemized Services Scope</h2>
            <p className="text-xs text-slate-500">Add services, quantity, and unit prices</p>
          </div>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Item</span>
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                {/* Service Quick Select & Name */}
                <div className="sm:col-span-6 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400">#{idx + 1}</span>
                    <select
                      onChange={(e) => handleServiceSelect(idx, e.target.value)}
                      className="h-8 rounded border border-slate-200 bg-white px-2 text-[11px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-haniis-500"
                    >
                      <option value="">Choose from Catalogue…</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Service Name *"
                    value={item.service_name}
                    onChange={(e) => updateItem(idx, 'service_name', e.target.value)}
                    className="h-9 w-full rounded border border-slate-200 bg-white px-3 text-xs font-bold text-slate-900 focus:outline-none focus:border-haniis-500 focus:ring-1 focus:ring-haniis-500"
                  />
                  <input
                    type="text"
                    placeholder="Specification / Scope description"
                    value={item.description}
                    onChange={(e) => updateItem(idx, 'description', e.target.value)}
                    className="h-8 w-full rounded border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:outline-none focus:border-haniis-500 focus:ring-1 focus:ring-haniis-500"
                  />
                </div>

                {/* Quantity */}
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Qty
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(idx, 'quantity', parseInt(e.target.value, 10) || 1)
                    }
                    className="h-9 w-full rounded border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-haniis-500"
                  />
                </div>

                {/* Unit Price */}
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Unit Price (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={item.unit_price || ''}
                    onChange={(e) =>
                      updateItem(idx, 'unit_price', parseFloat(e.target.value) || 0)
                    }
                    className="h-9 w-full rounded border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-haniis-500"
                  />
                </div>

                {/* Total & Delete */}
                <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-3 pt-5 sm:pt-4">
                  <span className="text-xs font-bold text-slate-900">
                    {formatCurrency(item.quantity * item.unit_price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    disabled={items.length <= 1}
                    className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-30"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Totals, Taxes & Terms Box */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Terms & Conditions */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            3. Terms &amp; Validity
          </h2>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                Proposal Validity Date
              </label>
              <input
                type="date"
                value={validityDate}
                onChange={(e) => setValidityDate(e.target.value)}
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                Payment &amp; Service Terms
              </label>
              <textarea
                rows={4}
                value={terms}
                onChange={(e) => setTerms(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Totals Summary Card */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4 flex flex-col justify-between">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            4. Financial Summary
          </h2>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <div className="flex items-center gap-2">
                <span>Special Discount (%)</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(parseFloat(e.target.value) || 0)}
                  className="h-7 w-16 rounded border border-slate-200 px-1 text-center text-xs font-semibold text-slate-900"
                />
              </div>
              <span className="font-semibold text-red-600">- {formatCurrency(discountAmount)}</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <div className="flex items-center gap-2">
                <span>GST Tax (%)</span>
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(parseFloat(e.target.value) || 0)}
                  className="h-7 w-16 rounded border border-slate-200 px-1 text-center text-xs font-semibold text-slate-900"
                />
              </div>
              <span className="font-semibold text-slate-900">+ {formatCurrency(taxAmount)}</span>
            </div>

            <div className="border-t border-slate-200 pt-3 flex items-center justify-between text-sm">
              <span className="font-bold text-slate-900">Total Quotation Value</span>
              <span className="font-extrabold text-base text-haniis-700">
                {formatCurrency(total)}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-600 pt-1">
              <div className="flex items-center gap-2">
                <span>Advance Required (₹)</span>
                <input
                  type="number"
                  min={0}
                  value={advanceAmount}
                  onChange={(e) => setAdvanceAmount(parseFloat(e.target.value) || 0)}
                  className="h-7 w-24 rounded border border-slate-200 px-1 text-right text-xs font-semibold text-slate-900"
                />
              </div>
              <span className="font-semibold text-slate-900">{formatCurrency(advanceAmount)}</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span>Balance on Completion</span>
              <span className="font-semibold text-slate-900">{formatCurrency(balanceAmount)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 font-bold text-xs text-white shadow-sm hover:bg-slate-800 disabled:opacity-60 transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating Quotation…
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                Create &amp; Save Quotation
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
