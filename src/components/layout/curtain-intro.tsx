'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export const CURTAIN_INTRO_SESSION_KEY = 'haniis-curtain-intro-seen';
export const CURTAIN_INTRO_OPENED_EVENT = 'haniis:curtain-opened';

export function CurtainIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const finishedRef = useRef(false);

  const revealSite = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsVisible(false);

    const main = document.getElementById('main-content');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }

    window.dispatchEvent(new Event(CURTAIN_INTRO_OPENED_EVENT));
  }, []);

  const markSessionSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(CURTAIN_INTRO_SESSION_KEY, 'true');
    } catch {
      // Storage can be disabled; the intro still opens for this page view.
    }
  }, []);

  const openWebsite = useCallback(() => {
    markSessionSeen();
    revealSite();
  }, [markSessionSeen, revealSite]);

  useEffect(() => {
    if (!isVisible) return;

    let hasBeenSeen = false;
    try {
      hasBeenSeen =
        window.sessionStorage.getItem(CURTAIN_INTRO_SESSION_KEY) === 'true';
    } catch {
      // Storage can be disabled; show the intro on each page load.
    }

    if (hasBeenSeen) {
      setIsVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    buttonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      openWebsite();
      return;
    }

    if (event.key !== 'Tab') return;

    const first = skipRef.current;
    const last = buttonRef.current;
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className="curtain-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Haniis Creations"
      onKeyDown={handleKeyDown}
    >
      <div className="curtain-intro__panels" aria-hidden="true">
        <div className="curtain-intro__panel curtain-intro__panel--left" />
        <div className="curtain-intro__panel curtain-intro__panel--right" />
      </div>

      <button
        ref={skipRef}
        className="curtain-intro__skip"
        type="button"
        onClick={() => {
          markSessionSeen();
          revealSite();
        }}
      >
        Skip
      </button>

      <div className="curtain-intro__welcome">
        <Image
          className="curtain-intro__logo"
          src="/logo.png"
          alt="Haniis Creations Pvt. Ltd. logo"
          width="1201"
          height="1253"
          priority
        />
        <p className="curtain-intro__tagline">
          One Stop Solutions for Every Celebration
        </p>
        <button
          ref={buttonRef}
          className="curtain-intro__enter"
          type="button"
          onClick={openWebsite}
        >
          Enter the Celebration
        </button>
      </div>
    </div>
  );
}
