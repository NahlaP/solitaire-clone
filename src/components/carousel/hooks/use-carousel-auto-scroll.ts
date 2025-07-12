import type { EmblaCarouselType } from 'embla-carousel';

import { useState, useEffect, useCallback } from 'react';

import type { UseCarouselAutoPlayReturn } from '../types';

// ----------------------------------------------------------------------

export function useCarouselAutoScroll(mainApi?: EmblaCarouselType): UseCarouselAutoPlayReturn {
  const [isPlaying, setIsPlaying] = useState(false);

  const onClickAutoplay = useCallback(
    (callback: () => void) => {
      const autoScroll = mainApi?.plugins()?.autoScroll as any;
      if (!autoScroll) return;

      const resetOrStop =
        autoScroll.options?.stopOnInteraction === false ? autoScroll.reset : autoScroll.stop;

      if (typeof resetOrStop === 'function') {
        resetOrStop();
      }
      callback();
    },
    [mainApi]
  );

  const onTogglePlay = useCallback(() => {
    const autoScroll = mainApi?.plugins()?.autoScroll as any;
    if (!autoScroll) return;

    const isCurrentlyPlaying = typeof autoScroll.isPlaying === 'function' ? autoScroll.isPlaying() : false;
    const playOrStop = isCurrentlyPlaying ? autoScroll.stop : autoScroll.play;
    
    if (typeof playOrStop === 'function') {
      playOrStop();
    }
  }, [mainApi]);

  useEffect(() => {
    const autoScroll = mainApi?.plugins()?.autoScroll as any;
    if (!autoScroll) return;

    const currentlyPlaying = typeof autoScroll.isPlaying === 'function' ? autoScroll.isPlaying() : false;
    setIsPlaying(currentlyPlaying);
    
    mainApi
      ?.on('autoScroll:play' as any, () => setIsPlaying(true))
      ?.on('autoScroll:stop' as any, () => setIsPlaying(false))
      ?.on('reInit', () => setIsPlaying(false));
  }, [mainApi]);

  return { isPlaying, onTogglePlay, onClickAutoplay };
}
