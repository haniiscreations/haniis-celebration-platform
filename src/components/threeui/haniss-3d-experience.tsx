'use client';

import { useEffect, useRef, useState } from 'react';
import { KageLandingPage } from '@designcodeio/threeui';
import {
  CURTAIN_INTRO_OPENED_EVENT,
  CURTAIN_INTRO_SESSION_KEY,
} from '@/components/layout/curtain-intro';

type Haniss3DExperienceProps = {
  srcDoc: string;
};

type EnquiryMessage = {
  type: 'haniss-3d:enquiry';
  requestId: string;
  payload: {
    customerName: string;
    phone: string;
    email?: string;
    eventType: string;
    eventDate?: string;
    guestCount?: number;
    selectedServices: string[];
    requirements?: string;
    budget: { type: 'unknown' };
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isEnquiryMessage(value: unknown): value is EnquiryMessage {
  if (!isRecord(value) || value.type !== 'haniss-3d:enquiry') return false;
  if (
    typeof value.requestId !== 'string' ||
    !/^[\w-]{1,100}$/.test(value.requestId) ||
    !isRecord(value.payload)
  ) {
    return false;
  }

  const { payload } = value;
  return (
    typeof payload.customerName === 'string' &&
    typeof payload.phone === 'string' &&
    (payload.email === undefined || typeof payload.email === 'string') &&
    typeof payload.eventType === 'string' &&
    (payload.eventDate === undefined || typeof payload.eventDate === 'string') &&
    (payload.guestCount === undefined ||
      (typeof payload.guestCount === 'number' &&
        Number.isInteger(payload.guestCount) &&
        payload.guestCount > 0)) &&
    Array.isArray(payload.selectedServices) &&
    payload.selectedServices.every((service) => typeof service === 'string') &&
    (payload.requirements === undefined || typeof payload.requirements === 'string') &&
    isRecord(payload.budget) &&
    payload.budget.type === 'unknown'
  );
}

export function Haniss3DExperience({ srcDoc }: Haniss3DExperienceProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [canStartExperience, setCanStartExperience] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CURTAIN_INTRO_SESSION_KEY) === 'true') {
        setCanStartExperience(true);
        return;
      }
    } catch {
      // The intro event below releases the experience when storage is disabled.
    }

    const startExperience = () => setCanStartExperience(true);
    window.addEventListener(CURTAIN_INTRO_OPENED_EVENT, startExperience, {
      once: true,
    });
    return () =>
      window.removeEventListener(CURTAIN_INTRO_OPENED_EVENT, startExperience);
  }, []);

  useEffect(() => {
    if (!canStartExperience) return;
    const root = frameRef.current;
    if (!root) return;

    const setFrameTitle = () => {
      const frame = root.querySelector('iframe');
      if (!frame) return false;
      frame.title = 'Haniis Creations — celebration planning experience';
      return true;
    };

    const observer = new MutationObserver(() => {
      if (setFrameTitle()) observer.disconnect();
    });
    observer.observe(root, { childList: true, subtree: true });
    setFrameTitle();

    async function handleMessage(event: MessageEvent<unknown>) {
      const frame = frameRef.current?.querySelector('iframe');
      const frameWindow = frame?.contentWindow;
      if (!frameWindow || event.source !== frameWindow) return;

      if (!isEnquiryMessage(event.data)) return;
      const message = event.data;

      try {
        const response = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(message.payload),
        });
        const body: unknown = await response.json();
        const result = isRecord(body) ? body : {};
        const fields = isRecord(result.fields) ? Object.values(result.fields) : [];
        const fieldError = fields
          .flat()
          .find((error): error is string => typeof error === 'string');
        const messageText =
          typeof result.message === 'string'
            ? result.message
            : typeof result.error === 'string'
              ? result.error
              : undefined;

        frameWindow.postMessage(
          {
            type: 'haniss-3d:enquiry-result',
            requestId: message.requestId,
            success: response.ok,
            message: response.ok
              ? messageText || 'Thank you. Your enquiry has been received.'
              : fieldError || messageText || 'We could not send your enquiry. Please try again.',
          },
          '*'
        );
      } catch {
        frameWindow.postMessage(
          {
            type: 'haniss-3d:enquiry-result',
            requestId: message.requestId,
            success: false,
            message: 'We could not connect. Please try again or contact us by phone.',
          },
          '*'
        );
      }
    }

    window.addEventListener('message', handleMessage);
    return () => {
      observer.disconnect();
      window.removeEventListener('message', handleMessage);
    };
  }, [canStartExperience]);

  return (
    <div ref={frameRef} className="haniss-3d-frame">
      {canStartExperience && (
        <KageLandingPage
          srcDoc={srcDoc}
          headingFont="onest"
          bodyFont="onest"
          headingWeight="400"
          bodyWeight="300"
          primaryColor="#713744"
          headingSize={46}
          bodySize={17}
          headingLetterSpacing={-0.012}
        />
      )}
    </div>
  );
}
