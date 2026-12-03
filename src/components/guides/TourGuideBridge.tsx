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
import Button from '../ui/Button';

const TourGuideBridge: React.FC = () => {
  const [show, setShow] = useState(false);
  return (
    <div data-testid="tour-guide-bridge">
      <Button type="button" variant="outline" size="sm" onClick={() => setShow(true)}>
        Start guided tour
      </Button>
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
