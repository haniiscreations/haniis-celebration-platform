'use client';

import * as React from 'react';
import { Palette, Home, SunMedium, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PreferencesState {
  style?: string;
  venueType?: string;
  season?: string;
}

interface StepPreferencesProps {
  preferences: PreferencesState;
  onChange: (prefs: PreferencesState) => void;
}

const STYLE_OPTIONS = [
  { id: 'royal', label: 'Royal & Grand', desc: 'Opulent lighting, rich fabrics, majestic setups' },
  { id: 'traditional', label: 'Traditional Heritage', desc: 'Classic marigold, authentic cultural elements, brass lamps' },
  { id: 'minimal', label: 'Modern & Minimalist', desc: 'Clean lines, elegant foliage, contemporary ambient lighting' },
  { id: 'pastel', label: 'Pastel & Dreamy', desc: 'Soft tones, floral arches, fairy light canopies' },
  { id: 'festive', label: 'Vibrant & Festive', desc: 'High energy, bold color palettes, dynamic stage decor' },
  { id: 'rustic', label: 'Rustic & Bohemian', desc: 'Earthy textures, pampas grass, warm wooden accents' },
];

const VENUE_OPTIONS = [
  { id: 'banquet-hall', label: 'Banquet Hall', icon: '🏛️' },
  { id: 'outdoor', label: 'Garden / Lawn', icon: '🌿' },
  { id: 'hotel-ballroom', label: 'Hotel Ballroom', icon: '✨' },
  { id: 'home', label: 'Home / Villa', icon: '🏡' },
  { id: 'resort', label: 'Resort / Destination', icon: '🌴' },
];

const SEASON_OPTIONS = [
  { id: 'winter', label: 'Winter (Nov - Feb)', icon: '❄️' },
  { id: 'summer', label: 'Summer (Mar - Jun)', icon: '☀️' },
  { id: 'monsoon', label: 'Monsoon (Jul - Oct)', icon: '🌧️' },
  { id: 'festive', label: 'Festive Season', icon: '🪔' },
];

export function StepPreferences({ preferences, onChange }: StepPreferencesProps) {
  const handleStyleSelect = (styleId: string) => {
    onChange({
      ...preferences,
      style: preferences.style === styleId ? undefined : styleId,
    });
  };

  const handleVenueSelect = (venueId: string) => {
    onChange({
      ...preferences,
      venueType: preferences.venueType === venueId ? undefined : venueId,
    });
  };

  const handleSeasonSelect = (seasonId: string) => {
    onChange({
      ...preferences,
      season: preferences.season === seasonId ? undefined : seasonId,
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">
          Ambiance &amp; Style Preferences
        </h2>
        <p className="text-sm text-text-secondary mt-1">
          Help our recommendation engine personalize your celebration blueprint with tailored visual concepts and services.
        </p>
      </div>

      {/* Style Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
          <Palette className="h-4 w-4 text-haniis-600" aria-hidden="true" />
          <span>Preferred Theme / Style</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {STYLE_OPTIONS.map((opt) => {
            const isSelected = preferences.style === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleStyleSelect(opt.id)}
                className={cn(
                  'flex flex-col p-4 rounded-xl border-2 text-left transition-all duration-150 active:scale-[0.98]',
                  isSelected
                    ? 'border-haniis-600 bg-haniis-50 text-haniis-900 shadow-sm ring-2 ring-haniis-600/20'
                    : 'border-border bg-surface hover:border-haniis-300'
                )}
              >
                <p className="text-sm font-bold">{opt.label}</p>
                <p className="text-xs text-text-muted mt-1 leading-snug">{opt.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Venue Preference */}
      <div className="space-y-3 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
          <Home className="h-4 w-4 text-haniis-600" aria-hidden="true" />
          <span>Venue Type Preference</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {VENUE_OPTIONS.map((venue) => {
            const isSelected = preferences.venueType === venue.id;
            return (
              <button
                key={venue.id}
                type="button"
                onClick={() => handleVenueSelect(venue.id)}
                className={cn(
                  'flex flex-col items-center justify-center p-3 rounded-lg border text-center transition-all duration-150',
                  isSelected
                    ? 'border-haniis-600 bg-haniis-50 text-haniis-900 font-bold ring-2 ring-haniis-600/20'
                    : 'border-border bg-surface text-text-primary hover:border-haniis-300'
                )}
              >
                <span className="text-xl mb-1" aria-hidden="true">{venue.icon}</span>
                <span className="text-xs">{venue.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Season Preference */}
      <div className="space-y-3 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
          <SunMedium className="h-4 w-4 text-haniis-600" aria-hidden="true" />
          <span>Expected Season</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SEASON_OPTIONS.map((season) => {
            const isSelected = preferences.season === season.id;
            return (
              <button
                key={season.id}
                type="button"
                onClick={() => handleSeasonSelect(season.id)}
                className={cn(
                  'flex items-center justify-center gap-2 p-3 rounded-lg border text-center transition-all duration-150',
                  isSelected
                    ? 'border-haniis-600 bg-haniis-50 text-haniis-900 font-bold ring-2 ring-haniis-600/20'
                    : 'border-border bg-surface text-text-primary hover:border-haniis-300'
                )}
              >
                <span className="text-base" aria-hidden="true">{season.icon}</span>
                <span className="text-xs font-medium">{season.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
