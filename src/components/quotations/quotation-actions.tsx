'use client';

import * as React from 'react';
import { Printer, Share2, MessageCircle, Copy, Check } from 'lucide-react';
import { formatCurrency, formatDate } from '@haniis/core';

interface QuotationActionsProps {
  quotationNumber: string;
  customerName: string;
  customerPhone?: string;
  totalAmount: number;
  validityDate?: string;
  customerViewUrl: string;
}

export function QuotationActions({
  quotationNumber,
  customerName,
  customerPhone,
  totalAmount,
  validityDate,
  customerViewUrl,
}: QuotationActionsProps) {
  const [copied, setCopied] = React.useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(customerViewUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  // WhatsApp Share Message
  const waMessage = encodeURIComponent(
    `Hello ${customerName},\n\n` +
      `Here is your customized celebration proposal from Haniis Creations:\n\n` +
      `📄 *Quotation Ref:* ${quotationNumber}\n` +
      `💰 *Total Estimate:* ${formatCurrency(totalAmount)}\n` +
      (validityDate ? `📅 *Valid Until:* ${formatDate(validityDate)}\n\n` : '\n') +
      `View your itemized celebration proposal here:\n${customerViewUrl}\n\n` +
      `Please let us know if you'd like to adjust any services or confirm the booking!`
  );

  const cleanPhone = (customerPhone || '').replace(/[^0-9]/g, '');
  const waLink = cleanPhone
    ? `https://wa.me/91${cleanPhone.slice(-10)}?text=${waMessage}`
    : `https://wa.me/?text=${waMessage}`;

  return (
    <div className="flex flex-wrap items-center gap-2.5 print:hidden">
      {/* Print / Save PDF */}
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        <span>Print / Save PDF</span>
      </button>

      {/* Share to WhatsApp */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#20BD5A] transition-colors"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Share via WhatsApp</span>
      </a>

      {/* Copy Customer Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-subtle hover:bg-slate-50 transition-colors"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span className="text-emerald-700">Link Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>Copy Proposal Link</span>
          </>
        )}
      </button>
    </div>
  );
}
