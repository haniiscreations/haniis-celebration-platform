'use client';

import * as React from 'react';
import { SUPPORTED_LOCATIONS } from '@haniis/config';
import { formatGuestCount } from '@haniis/core';
import { Input } from '@/components/ui/input';
import { Calendar, MapPin, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepEventDetailsProps {
  date: string;
  onDateChange: (date: string) => void;
  location: string;
  onLocationChange: (location: string) => void;
  guestCount?: number;
  onGuestCountChange: (count?: number) => void;
  errors?: {
    date?: string;
    location?: string;
    guestCount?: string;
  };
}

const GUEST_PRESETS = [50, 100, 200, 500, 1000];

export function StepEventDetails({
  date,
  onDateChange,
  location,
  onLocationChange,
  guestCount,
  onGuestCountChange,
  errors,
}: StepEventDetailsProps) {
  const [isCustomLocation, setIsCustomLocation] = React.useState(() => {
    return (
      Boolean(location) &&
      !SUPPORTED_LOCATIONS.some(
        (l) => l.name.toLowerCase() === location.toLowerCase()
      )
    );
  });

  const [customLocationText, setCustomLocationText] = React.useState(() => {
    const isKnown = SUPPORTED_LOCATIONS.some(
      (l) => l.name.toLowerCase() === location.toLowerCase()
    );
    return isKnown ? '' : location;
  });

  const handleSelectLocation = (locName: string) => {
    if (locName === 'other') {
      setIsCustomLocation(true);
      onLocationChange(customLocationText || 'Hyderabad Region');
    } else {
      setIsCustomLocation(false);
      onLocationChange(locName);
    }
  };

  const handleCustomLocationChange = (val: string) => {
    setCustomLocationText(val);
    onLocationChange(val);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">
          When and where is the event?
        </h2>
        <p className="text-sm text-text-secondary mt-1">
          Tell us about the timing, location, and expected scale of your gathering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Date Field */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
            <Calendar className="h-4 w-4 text-haniis-600" aria-hidden="true" />
            <span>Event Date</span>
          </div>
          <Input
            type="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => onDateChange(e.target.value)}
            error={errors?.date}
            className="w-full"
            aria-label="Event Date"
          />
          <p className="text-xs text-text-muted">
            Approximate dates are fine. You can adjust this later during quotation prep.
          </p>
        </div>

        {/* Location Selector */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
            <MapPin className="h-4 w-4 text-haniis-600" aria-hidden="true" />
            <span>Celebration Location</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SUPPORTED_LOCATIONS.map((loc) => {
              const isSelected = !isCustomLocation && location.toLowerCase() === loc.name.toLowerCase();

              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleSelectLocation(loc.name)}
                  className={cn(
                    'flex flex-col items-center justify-center rounded-lg border py-2.5 px-3 text-xs font-medium transition-all duration-150',
                    isSelected
                      ? 'border-haniis-600 bg-haniis-50 text-haniis-800 font-bold ring-2 ring-haniis-600/20'
                      : 'border-border bg-surface text-text-primary hover:border-haniis-300'
                  )}
                >
                  <span>{loc.name}</span>
                  <span className="text-[10px] text-text-muted">{loc.state}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleSelectLocation('other')}
              className={cn(
                'flex flex-col items-center justify-center rounded-lg border py-2.5 px-3 text-xs font-medium transition-all duration-150',
                isCustomLocation
                  ? 'border-haniis-600 bg-haniis-50 text-haniis-800 font-bold ring-2 ring-haniis-600/20'
                  : 'border-border bg-surface text-text-primary hover:border-haniis-300'
              )}
            >
              <span>Other City</span>
              <span className="text-[10px] text-text-muted">Specify below</span>
            </button>
          </div>

          {isCustomLocation && (
            <div className="pt-2 animate-in fade-in">
              <Input
                placeholder="e.g. Karimnagar, Nizamabad, Bangalore..."
                value={customLocationText}
                onChange={(e) => handleCustomLocationChange(e.target.value)}
                error={errors?.location}
                aria-label="Custom location"
              />
            </div>
          )}

          {errors?.location && !isCustomLocation && (
            <p className="text-xs text-error font-medium" role="alert">
              {errors.location}
            </p>
          )}
        </div>
      </div>

      {/* Guest Count Selector */}
      <div className="space-y-3 pt-2 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
            <Users className="h-4 w-4 text-haniis-600" aria-hidden="true" />
            <span>Estimated Guest Count</span>
          </div>
          {guestCount ? (
            <span className="text-xs font-bold text-haniis-700 bg-haniis-100 px-2.5 py-0.5 rounded-full">
              ~{formatGuestCount(guestCount)} Guests
            </span>
          ) : null}
        </div>

        {/* Preset Chips */}
        <div className="flex flex-wrap gap-2">
          {GUEST_PRESETS.map((preset) => {
            const isSelected = guestCount === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onGuestCountChange(preset)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-xs font-medium transition-colors border',
                  isSelected
                    ? 'border-haniis-600 bg-haniis-600 text-white shadow-sm'
                    : 'border-border bg-surface text-text-secondary hover:border-haniis-300 hover:text-text-primary'
                )}
              >
                {preset} Guests
              </button>
            );
          })}
        </div>

        {/* Custom input */}
        <div className="max-w-xs pt-1">
          <Input
            type="number"
            min={1}
            max={50000}
            placeholder="Or enter custom number of guests"
            value={guestCount !== undefined ? guestCount : ''}
            onChange={(e) => {
              const val = e.target.value ? parseInt(e.target.value, 10) : undefined;
              onGuestCountChange(val);
            }}
            error={errors?.guestCount}
            aria-label="Custom guest count"
          />
        </div>
      </div>
    </div>
  );
}
