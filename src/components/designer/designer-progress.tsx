'use client';

import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StepItem {
  number: number;
  title: string;
  shortTitle: string;
}

export const DESIGNER_STEPS: StepItem[] = [
  { number: 1, title: 'Celebration Type', shortTitle: 'Occasion' },
  { number: 2, title: 'Event Details', shortTitle: 'Details' },
  { number: 3, title: 'Budget', shortTitle: 'Budget' },
  { number: 4, title: 'Services & Scope', shortTitle: 'Services' },
  { number: 5, title: 'Style & Preferences', shortTitle: 'Style' },
  { number: 6, title: 'Blueprint & Proposal', shortTitle: 'Blueprint' },
];

interface DesignerProgressProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
  maxStepReached: number;
}

export function DesignerProgress({
  currentStep,
  onStepClick,
  maxStepReached,
}: DesignerProgressProps) {
  const progressPercentage = ((currentStep - 1) / (DESIGNER_STEPS.length - 1)) * 100;

  return (
    <div className="w-full" aria-label="Celebration planning progress">
      {/* Mobile step indicator */}
      <div className="flex items-center justify-between sm:hidden mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-haniis-600">
          Step {currentStep} of {DESIGNER_STEPS.length}
        </span>
        <span className="text-sm font-bold text-text-primary">
          {DESIGNER_STEPS[currentStep - 1]?.title}
        </span>
      </div>

      {/* Progress Bar (all screens) */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-border-muted mb-6">
        <div
          className="h-full bg-gradient-to-r from-haniis-500 to-haniis-600 transition-all duration-300 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Desktop Stepper */}
      <nav aria-label="Steps" className="hidden sm:block">
        <ol className="flex items-center justify-between">
          {DESIGNER_STEPS.map((step) => {
            const isCompleted = step.number < currentStep;
            const isCurrent = step.number === currentStep;
            const isAccessible = step.number <= maxStepReached;

            return (
              <li key={step.number} className="flex flex-col items-center relative flex-1">
                <button
                  type="button"
                  disabled={!isAccessible}
                  onClick={() => isAccessible && onStepClick?.(step.number)}
                  className={cn(
                    'group flex flex-col items-center focus:outline-none transition-transform active:scale-95 disabled:pointer-events-none disabled:cursor-not-allowed',
                    isAccessible ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <div
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all duration-200 border-2',
                      isCompleted &&
                        'bg-haniis-600 border-haniis-600 text-white shadow-sm',
                      isCurrent &&
                        'bg-surface border-haniis-600 text-haniis-600 ring-4 ring-haniis-100 font-extrabold',
                      !isCompleted &&
                        !isCurrent &&
                        'bg-surface border-border text-text-muted group-hover:border-haniis-300'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <span
                    className={cn(
                      'mt-2 text-xs font-medium text-center transition-colors line-clamp-1',
                      isCurrent && 'text-haniis-700 font-bold',
                      isCompleted && 'text-text-primary',
                      !isCompleted && !isCurrent && 'text-text-muted'
                    )}
                  >
                    {step.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
