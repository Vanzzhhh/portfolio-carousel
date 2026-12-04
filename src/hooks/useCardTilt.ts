import { useCallback, useRef } from 'react';

export interface TiltState {
  rotateX: number;
  rotateY: number;
}

export interface UseCardTiltReturn {
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
  getTiltStyle: () => React.CSSProperties;
}

const MAX_TILT = 6; // degrees

export function useCardTilt(): UseCardTiltReturn {
  const tiltRef = useRef<TiltState>({ rotateX: 0, rotateY: 0 });
  const rafId   = useRef<number>(0);
  const elRef   = useRef<HTMLElement | null>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    elRef.current = el;
    const rect = el.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);

    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      tiltRef.current = {
        rotateY: dx * MAX_TILT,
        rotateX: -dy * MAX_TILT,
      };
      if (elRef.current) {
        elRef.current.style.transform =
          `rotateX(${tiltRef.current.rotateX}deg) rotateY(${tiltRef.current.rotateY}deg)`;
      }
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    cancelAnimationFrame(rafId.current);
    if (elRef.current) {
      elRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    tiltRef.current = { rotateX: 0, rotateY: 0 };
  }, []);

  const getTiltStyle = useCallback((): React.CSSProperties => ({
    transition: 'transform 0.15s ease',
    willChange: 'transform',
  }), []);

  return { onMouseMove, onMouseLeave, getTiltStyle };
}
