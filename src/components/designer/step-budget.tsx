'use client';

import * as React from 'react';
import { BudgetInput, formatCurrency, formatBudget } from '@haniis/core';
import { CelebrationPackage } from '@haniis/config';
import { Input } from '@/components/ui/input';
import { HelpCircle, Sparkles, Sliders, DollarSign, HelpCircle as QuestionMark } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepBudgetProps {
  budget: BudgetInput;
  onChange: (budget: BudgetInput) => void;
  selectedPackage?: CelebrationPackage;
  error?: string;
}

type BudgetMode = 'flexible' | 'unknown' | 'approximate' | 'range' | 'exact';

const BUDGET_MODES: {
  id: BudgetMode;
  title: string;
  description: string;
  icon: typeof Sparkles;
}[] = [
  {
    id: 'flexible',
    title: 'Flexible',
    description: 'I want to see what is possible and adjust based on recommendations.',
    icon: Sparkles,
  },
  {
    id: 'unknown',
    title: 'Not Sure Yet',
    description: 'First time planning or looking for guidance from your team.',
    icon: QuestionMark,
  },
  {
    id: 'approximate',
    title: 'Approximate Target',
    description: 'I have a rough target amount in mind (e.g., around ₹2,00,000).',
    icon: Sliders,
  },
  {
    id: 'range',
    title: 'Budget Range',
    description: 'I have a minimum and maximum budget bracket.',
    icon: Sliders,
  },
  {
    id: 'exact',
    title: 'Fixed Budget',
    description: 'I have a specific fixed budget allocated for this celebration.',
    icon: DollarSign,
  },
];

export function StepBudget({ budget, onChange, selectedPackage, error }: StepBudgetProps) {
  const currentMode = budget.type as BudgetMode;

  const handleModeChange = (mode: BudgetMode) => {
    switch (mode) {
      case 'flexible':
        onChange({ type: 'flexible' });
        break;
      case 'unknown':
        onChange({ type: 'unknown' });
        break;
      case 'approximate':
        onChange({
          type: 'approximate',
          amount: budget.type === 'exact' ? budget.amount : (selectedPackage?.startingPrice || 100000),
        });
        break;
      case 'range':
        onChange({
          type: 'range',
          min: selectedPackage ? Math.round(selectedPackage.startingPrice * 0.8) : 50000,
          max: selectedPackage ? Math.round(selectedPackage.startingPrice * 1.5) : 200000,
        });
        break;
      case 'exact':
        onChange({
          type: 'exact',
          amount: budget.type === 'approximate' ? budget.amount : (selectedPackage?.startingPrice || 150000),
        });
        break;
    }
  };

  return (
    <div className="space-y-6">
      {selectedPackage && (
        <div className="rounded-xl border border-[#C8A25D] bg-[#FDFBF6] p-4 flex items-center gap-3 shadow-subtle">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B3028] text-[#C8A25D] shrink-0 font-bold font-serif text-sm">
            ₹
          </div>
          <div className="text-sm">
            <span className="font-bold text-[#0B3028]">{selectedPackage.name}</span> has a starting baseline of{' '}
            <span className="font-extrabold text-[#0B3028] font-serif">{selectedPackage.priceFormatted}</span>.
            <p className="text-xs text-[#5F7C73] mt-0.5">
              Select a target budget or choose flexible. Starting estimates scale based on guest count and venue.
            </p>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-text-primary">
          What is your investment preference?
        </h2>
        <p className="text-sm text-text-secondary mt-1">
          We curate extraordinary celebrations at every scale. Choose whichever option feels most comfortable.
        </p>
      </div>

      {/* Mode Selection Cards */}
      <div
        role="radiogroup"
        aria-label="Budget preference modes"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {BUDGET_MODES.map((mode) => {
          const isSelected = currentMode === mode.id;
          const Icon = mode.icon;

          return (
            <button
              key={mode.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleModeChange(mode.id)}
              className={cn(
                'flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500',
                isSelected
                  ? 'border-haniis-600 bg-haniis-50/60 shadow-sm ring-2 ring-haniis-600/20'
                  : 'border-border bg-surface hover:border-haniis-300'
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-lg text-xs',
                    isSelected
                      ? 'bg-haniis-600 text-white'
                      : 'bg-surface-muted text-text-muted'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <span
                  className={cn(
                    'text-sm font-bold',
                    isSelected ? 'text-haniis-900' : 'text-text-primary'
                  )}
                >
                  {mode.title}
                </span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                {mode.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Inputs specific to each mode */}
      <div className="rounded-xl border border-border bg-surface-muted/60 p-5 space-y-4">
        {currentMode === 'flexible' && (
          <div className="flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-haniis-600 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-text-primary">
                Flexible Planning Selected
              </p>
              <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">
                Our recommendation engine will suggest essential and premium services across different tiers so you can select what fits best.
              </p>
            </div>
          </div>
        )}

        {currentMode === 'unknown' && (
          <div className="flex items-start gap-3">
            <HelpCircle className="h-5 w-5 text-haniis-600 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-text-primary">
                Consultation &amp; Guidance
              </p>
              <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">
                No budget specified — our event team will discuss options transparently and provide a tailored scope after reviewing your requirements.
              </p>
            </div>
          </div>
        )}

        {currentMode === 'approximate' && budget.type === 'approximate' && (
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-text-primary">
              Approximate Target Amount (₹)
            </label>
            <div className="flex items-center gap-3 max-w-sm">
              <Input
                type="number"
                min={5000}
                step={5000}
                value={budget.amount || ''}
                onChange={(e) =>
                  onChange({
                    type: 'approximate',
                    amount: Math.max(0, parseInt(e.target.value, 10) || 0),
                  })
                }
                placeholder="e.g. 150000"
                aria-label="Approximate budget in Rupees"
              />
            </div>
            <p className="text-xs text-text-muted">
              Target: <span className="font-semibold text-text-primary">{formatCurrency(budget.amount || 0)}</span> (allows ±10-20% flexibility)
            </p>
          </div>
        )}

        {currentMode === 'exact' && budget.type === 'exact' && (
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-text-primary">
              Fixed Budget Amount (₹)
            </label>
            <div className="flex items-center gap-3 max-w-sm">
              <Input
                type="number"
                min={5000}
                step={5000}
                value={budget.amount || ''}
                onChange={(e) =>
                  onChange({
                    type: 'exact',
                    amount: Math.max(0, parseInt(e.target.value, 10) || 0),
                  })
                }
                placeholder="e.g. 200000"
                aria-label="Fixed budget in Rupees"
              />
            </div>
            <p className="text-xs text-text-muted">
              Selected: <span className="font-semibold text-text-primary">{formatCurrency(budget.amount || 0)}</span>
            </p>
          </div>
        )}

        {currentMode === 'range' && budget.type === 'range' && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-text-primary">
              Select Budget Bracket (₹)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
              <Input
                type="number"
                label="Minimum Budget (₹)"
                min={5000}
                step={5000}
                value={budget.min || ''}
                onChange={(e) =>
                  onChange({
                    type: 'range',
                    min: Math.max(0, parseInt(e.target.value, 10) || 0),
                    max: budget.max,
                  })
                }
                aria-label="Minimum budget"
              />
              <Input
                type="number"
                label="Maximum Budget (₹)"
                min={5000}
                step={5000}
                value={budget.max || ''}
                onChange={(e) =>
                  onChange({
                    type: 'range',
                    min: budget.min,
                    max: Math.max(budget.min, parseInt(e.target.value, 10) || 0),
                  })
                }
                aria-label="Maximum budget"
              />
            </div>
            <p className="text-xs text-text-muted">
              Selected Range:{' '}
              <span className="font-semibold text-text-primary">
                {formatBudget(budget)}
              </span>
            </p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-error font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
