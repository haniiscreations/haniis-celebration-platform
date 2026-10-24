'use client';

import * as React from 'react';
import { CELEBRATION_TYPES, CelebrationType, CelebrationPackage } from '@haniis/config';
import { cn } from '@/lib/utils';
import { CheckCircle2, Search } from 'lucide-react';

interface StepCelebrationTypeProps {
  selectedType: string;
  onSelect: (typeId: string) => void;
  selectedPackage?: CelebrationPackage;
  error?: string;
}

export function StepCelebrationType({
  selectedType,
  onSelect,
  selectedPackage,
  error,
}: StepCelebrationTypeProps) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredTypes = React.useMemo(() => {
    if (!searchQuery.trim()) return CELEBRATION_TYPES;
    const query = searchQuery.toLowerCase();
    return CELEBRATION_TYPES.filter(
      (ct) =>
        ct.name.toLowerCase().includes(query) ||
        ct.description.toLowerCase().includes(query) ||
        ct.keywords.some((k) => k.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      {selectedPackage && (
        <div className="rounded-xl border border-[#C8A25D] bg-[#FDFBF6] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-subtle">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B3028] text-[#C8A25D] shrink-0 font-bold text-sm">
              ✓
            </div>
            <div>
              <p className="text-xs font-bold text-[#C8A25D] uppercase tracking-wider">
                Package Configured: {selectedPackage.name}
              </p>
              <p className="text-sm font-bold text-[#0B3028]">
                Starting at {selectedPackage.priceFormatted} &bull; {selectedPackage.positioning}
              </p>
              <p className="text-xs text-[#5F7C73] mt-0.5">
                We pre-selected an occasion for you, but you can select any occasion below.
              </p>
            </div>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-text-primary">
          What are you celebrating?
        </h2>
        <p className="text-sm text-text-secondary mt-1">
          Select the occasion you are planning. We customize every detail to match your celebration style.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          placeholder="Search wedding, birthday, housewarming..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-10 w-full rounded-lg border border-border bg-surface pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20 transition-all"
          aria-label="Search celebration types"
        />
      </div>

      {/* Celebration Grid */}
      <div
        role="radiogroup"
        aria-label="Celebration Types"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {filteredTypes.map((ct: CelebrationType) => {
          const isSelected = selectedType === ct.id;

          return (
            <button
              key={ct.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(ct.id)}
              className={cn(
                'group relative flex flex-col items-center justify-between rounded-xl border-2 p-4 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500 active:scale-[0.98]',
                isSelected
                  ? 'border-haniis-600 bg-haniis-50/60 shadow-sm ring-2 ring-haniis-600/20'
                  : 'border-border bg-surface hover:border-haniis-300 hover:bg-surface-muted/50'
              )}
            >
              {isSelected && (
                <CheckCircle2
                  className="absolute top-2.5 right-2.5 h-4 w-4 text-haniis-600 animate-in fade-in zoom-in"
                  aria-hidden="true"
                />
              )}

              <span
                className="text-3xl sm:text-4xl my-2 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                {ct.icon}
              </span>

              <div className="w-full mt-1">
                <p
                  className={cn(
                    'text-sm font-semibold transition-colors leading-snug',
                    isSelected ? 'text-haniis-900' : 'text-text-primary'
                  )}
                >
                  {ct.name}
                </p>
                <p className="text-[11px] text-text-muted mt-1 line-clamp-2 leading-tight">
                  {ct.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {filteredTypes.length === 0 && (
        <div className="text-center py-8 rounded-xl border border-dashed border-border bg-surface-muted/50">
          <p className="text-sm text-text-secondary">
            No celebrations found matching &quot;{searchQuery}&quot;.
          </p>
          <button
            type="button"
            onClick={() => onSelect('custom-celebration')}
            className="mt-3 text-xs font-semibold text-haniis-600 hover:underline"
          >
            Select &quot;Custom Celebration&quot; instead →
          </button>
        </div>
      )}

      {error && (
        <p className="text-xs text-error font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
