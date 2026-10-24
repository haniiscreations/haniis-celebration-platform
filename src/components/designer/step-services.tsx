'use client';

import * as React from 'react';
import { SERVICE_CATEGORIES, SERVICES, Service, ServiceCategory, CelebrationPackage } from '@haniis/config';
import { Textarea } from '@/components/ui/textarea';
import { Check, Plus, Layers, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepServicesProps {
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
  onSelectMultiple: (serviceIds: string[]) => void;
  requirements: string;
  onRequirementsChange: (requirements: string) => void;
  selectedPackage?: CelebrationPackage;
  error?: string;
}

export function StepServices({
  selectedServices,
  onToggleService,
  onSelectMultiple,
  requirements,
  onRequirementsChange,
  selectedPackage,
  error,
}: StepServicesProps) {
  const [activeCategory, setActiveCategory] = React.useState<string>('all');

  const filteredCategories = React.useMemo(() => {
    if (activeCategory === 'all') return SERVICE_CATEGORIES;
    return SERVICE_CATEGORIES.filter((c) => c.id === activeCategory);
  }, [activeCategory]);

  const handleSelectAllInCategory = (categoryId: string) => {
    const catServices = SERVICES.filter((s) => s.categoryId === categoryId).map(
      (s) => s.id
    );
    const newSelected = Array.from(new Set([...selectedServices, ...catServices]));
    onSelectMultiple(newSelected);
  };

  const handleClearCategory = (categoryId: string) => {
    const catServices = new Set(
      SERVICES.filter((s) => s.categoryId === categoryId).map((s) => s.id)
    );
    const newSelected = selectedServices.filter((id) => !catServices.has(id));
    onSelectMultiple(newSelected);
  };

  return (
    <div className="space-y-6">
      {selectedPackage && (
        <div className="rounded-xl border border-[#C8A25D] bg-[#FDFBF6] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-subtle">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-block text-xs font-bold text-[#C8A25D] uppercase tracking-wider">
                Pre-loaded from {selectedPackage.name}
              </span>
              <span className="text-xs text-[#5F7C73] font-medium">({selectedPackage.priceFormatted} starting)</span>
            </div>
            <p className="text-xs text-[#25382E] leading-relaxed">
              We pre-selected {selectedPackage.serviceIds.length} foundational services for you. You can freely add or deselect any services to customize your celebration.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectMultiple(selectedPackage.serviceIds)}
            className="text-xs font-semibold text-[#0B3028] underline hover:text-[#134439] shrink-0"
          >
            Reset to Package Inclusions
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">
            Select Services &amp; Requirements
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            Pick any services you are interested in. You can refine or add items at any stage.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-haniis-100 px-3.5 py-1 text-xs font-bold text-haniis-800 self-start sm:self-auto">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{selectedServices.length} Selected</span>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide border-b border-border">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={cn(
            'whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
            activeCategory === 'all'
              ? 'bg-haniis-600 text-white shadow-sm'
              : 'bg-surface text-text-secondary hover:bg-surface-muted hover:text-text-primary'
          )}
        >
          All Categories ({SERVICE_CATEGORIES.length})
        </button>

        {SERVICE_CATEGORIES.map((cat) => {
          const count = SERVICES.filter(
            (s) => s.categoryId === cat.id && selectedServices.includes(s.id)
          ).length;
          const isSelected = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                isSelected
                  ? 'bg-haniis-600 text-white shadow-sm'
                  : 'bg-surface text-text-secondary hover:bg-surface-muted hover:text-text-primary'
              )}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
              {count > 0 && (
                <span
                  className={cn(
                    'ml-1 rounded-full px-1.5 py-0.2 text-[10px]',
                    isSelected ? 'bg-white/20 text-white' : 'bg-haniis-100 text-haniis-800'
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Service Categories Accordions/Sections */}
      <div className="space-y-6">
        {filteredCategories.map((cat) => {
          const categoryServices = SERVICES.filter((s) => s.categoryId === cat.id);
          const selectedInCat = categoryServices.filter((s) =>
            selectedServices.includes(s.id)
          );
          const allSelected =
            categoryServices.length > 0 &&
            selectedInCat.length === categoryServices.length;

          return (
            <div
              key={cat.id}
              className="rounded-xl border border-border bg-surface p-5 space-y-4"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-text-primary">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-text-muted">{cat.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      allSelected
                        ? handleClearCategory(cat.id)
                        : handleSelectAllInCategory(cat.id)
                    }
                    className="text-xs font-medium text-haniis-600 hover:text-haniis-700 hover:underline"
                  >
                    {allSelected ? 'Deselect All' : 'Select All'}
                  </button>
                </div>
              </div>

              {/* Service Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {categoryServices.map((service: Service) => {
                  const isChecked = selectedServices.includes(service.id);

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={cn(
                        'flex items-start gap-3 rounded-lg border p-3 text-left transition-all duration-150 active:scale-[0.99]',
                        isChecked
                          ? 'border-haniis-600 bg-haniis-50/70 text-haniis-900 shadow-sm'
                          : 'border-border bg-surface text-text-primary hover:border-haniis-300 hover:bg-surface-muted/50'
                      )}
                    >
                      <div
                        className={cn(
                          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                          isChecked
                            ? 'border-haniis-600 bg-haniis-600 text-white'
                            : 'border-border bg-surface'
                        )}
                      >
                        {isChecked && (
                          <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold leading-tight">
                          {service.name}
                        </p>
                        <p className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                          {service.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional requirements textarea */}
      <div className="pt-2">
        <Textarea
          label="Special Requests & Notes (Optional)"
          placeholder="Describe any themes, colors, dietary preferences, or specific ideas you have in mind..."
          value={requirements}
          onChange={(e) => onRequirementsChange(e.target.value)}
          rows={3}
        />
      </div>

      {error && (
        <p className="text-xs text-error font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
