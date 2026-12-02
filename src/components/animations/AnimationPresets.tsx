/**
 * Animation preset showcase.
 *
 * Mounts the advanced animation primitives that had no call sites. The
 * canonical page-level wrappers remain PageTransition and ScrollReveal; the
 * interactive presets here are the building blocks those wrappers compose.
 */
import React from 'react';
import GestureWrapper from './GestureWrapper';
import LoadingSequence from './LoadingSequence';
import MagneticHover from './MagneticHover';
import ParallaxLayer from './ParallaxLayer';
import TextScramble from './TextScramble';
import ScrollReveal from './ScrollReveal';
import FadeStagger from './FadeStagger';

const AnimationPresets: React.FC = () => (
  <section data-testid="animation-presets" className="space-y-4">
    <ScrollReveal>
      <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
        <TextScramble text="Learn a little every day." />
      </div>
    </ScrollReveal>
    <FadeStagger>
      <div className="flex flex-wrap items-center gap-3">
        <MagneticHover>
          <button type="button" className="px-4 py-2 rounded-control bg-indigo-600 text-white text-sm">
            Magnetic button
          </button>
        </MagneticHover>
        <ParallaxLayer speed={0.2}>
          <span className="text-sm text-text-muted">Parallax layer</span>
        </ParallaxLayer>
      </div>
    </FadeStagger>
    <GestureWrapper onSwipeLeft={() => undefined} onSwipeRight={() => undefined} onTap={() => undefined}>
      <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-sm">
        Swipe or tap this card to try the gesture preset.
      </div>
    </GestureWrapper>
    <LoadingSequence isLoading={false} duration={600} />
  </section>
);

export default AnimationPresets;
