/**
 * Onboarding tour bridge.
 *
 * OnboardingPage is owned by another workstream. Mount `<TourGuideBridge />`
 * there to activate the standalone TourGuide and its launcher. The tour is
 * opt-in (autoStart = false) to avoid interrupting returning users.
 */
import React, { useState } from 'react';
import TourGuide from './TourGuide';
import TourGuideLauncher from './TourGuideLauncher';

const TourGuideBridge: React.FC = () => {
  const [show, setShow] = useState(false);
  return (
    <div data-testid="tour-guide-bridge">
      <button
        type="button"
        onClick={() => setShow(true)}
        className="px-4 py-2 text-sm rounded-control border border-gray-200 dark:border-gray-600"
      >
        Start guided tour
      </button>
      {show && (
        <TourGuide
          autoStart
          onComplete={() => setShow(false)}
          onSkip={() => setShow(false)}
        />
      )}
      <TourGuideLauncher autoStart={false} />
    </div>
  );
};

export default TourGuideBridge;
