import { useCallback, useEffect, useRef, useState } from 'react';
import { CARD_COUNT, STEP_ANGLE } from '../data/carouselData';

// ─── Normalise angle to (-180, 180] ──────────────────────────────────────────
export function normaliseAngle(deg: number): number {
  let a = deg % 360;
  if (a > 180)  a -= 360;
  if (a <= -180) a += 360;
  return a;
}

// ─── Snap ring rotation to nearest card ──────────────────────────────────────
function snapToNearest(rotation: number): { rotation: number; index: number } {
  const raw   = -rotation / STEP_ANGLE;
  const index = Math.round(raw);
  return {
    rotation: -index * STEP_ANGLE,
    index:    ((index % CARD_COUNT) + CARD_COUNT) % CARD_COUNT,
  };
}

// ─── Public interface ─────────────────────────────────────────────────────────
export interface UseCarouselReturn {
  rotation:      number;
  activeIndex:   number;
  isDragging:    boolean;
  goToCard:      (index: number) => void;
  onPointerDown: (e: React.PointerEvent) => void;
  onPointerMove: (e: React.PointerEvent) => void;
  onPointerUp:   (e: React.PointerEvent) => void;
  onWheel:       (e: React.WheelEvent) => void;
}

const DRAG_SENSITIVITY  = 0.38;
const WHEEL_SENSITIVITY = 0.10;
const INERTIA_DECAY     = 0.87;

export function useCarousel(initialIndex = 0): UseCarouselReturn {
  const [rotation,    setRotation]    = useState(-initialIndex * STEP_ANGLE);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isDragging,  setIsDragging]  = useState(false);

  // Refs so callbacks always read fresh values
  const rotationRef    = useRef(rotation);
  const isDraggingRef  = useRef(false);
  const activeIdxRef   = useRef(activeIndex);
  const dragStartX     = useRef(0);
  const dragStartRot   = useRef(0);
  const wheelVelocity  = useRef(0);
  const rafId          = useRef<number>(0);

  // Keep refs in sync with state
  rotationRef.current   = rotation;
  activeIdxRef.current  = activeIndex;

  // ── Navigate to a specific card ───────────────────────────────────────────
  const goToCard = useCallback((index: number) => {
    const current = activeIdxRef.current;
    let   diff    = index - current;
    if (diff >  CARD_COUNT / 2) diff -= CARD_COUNT;
    if (diff < -CARD_COUNT / 2) diff += CARD_COUNT;

    const newRot = rotationRef.current - diff * STEP_ANGLE;
    rotationRef.current = newRot;
    setRotation(newRot);
    setActiveIndex(index);
  }, []);

  // ── Keyboard navigation ───────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        const prev = (activeIdxRef.current - 1 + CARD_COUNT) % CARD_COUNT;
        goToCard(prev);
      }
      if (e.key === 'ArrowRight') {
        const next = (activeIdxRef.current + 1) % CARD_COUNT;
        goToCard(next);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goToCard]);

  // ── Pointer / drag ────────────────────────────────────────────────────────
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartX.current   = e.clientX;
    dragStartRot.current = rotationRef.current;
    isDraggingRef.current = true;
    setIsDragging(true);
    cancelAnimationFrame(rafId.current);
    wheelVelocity.current = 0;
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const delta  = e.clientX - dragStartX.current;
    const newRot = dragStartRot.current + delta * DRAG_SENSITIVITY;
    rotationRef.current = newRot;
    setRotation(newRot);
  }, []);

  const onPointerUp = useCallback((_e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    const { rotation: snapped, index } = snapToNearest(rotationRef.current);
    rotationRef.current = snapped;
    setRotation(snapped);
    setActiveIndex(index);
  }, []);

  // ── Mouse wheel with inertia ──────────────────────────────────────────────
  const onWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * WHEEL_SENSITIVITY;
    wheelVelocity.current += delta;

    cancelAnimationFrame(rafId.current);

    const tick = () => {
      wheelVelocity.current *= INERTIA_DECAY;
      const next = rotationRef.current - wheelVelocity.current;
      rotationRef.current = next;
      setRotation(next);

      if (Math.abs(wheelVelocity.current) > 0.25) {
        rafId.current = requestAnimationFrame(tick);
      } else {
        const { rotation: snapped, index } = snapToNearest(rotationRef.current);
        rotationRef.current = snapped;
        setRotation(snapped);
        setActiveIndex(index);
      }
    };

    rafId.current = requestAnimationFrame(tick);
  }, []);

  // Cleanup
  useEffect(() => () => cancelAnimationFrame(rafId.current), []);

  return {
    rotation,
    activeIndex,
    isDragging,
    goToCard,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onWheel,
  };
}
