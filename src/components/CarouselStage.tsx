import { CSSProperties, useEffect, useRef } from 'react';
import {
  CAROUSEL_CARDS,
  STEP_ANGLE,
  RADIUS_PX,
  CARD_W_PX,
  CARD_H_PX,
} from '../data/carouselData';
import { UseCarouselReturn, normaliseAngle } from '../hooks/useCarousel';
import AboutCard    from './AboutCard';
import ProjectCard  from './ProjectCard';

interface CarouselStageProps {
  carousel: UseCarouselReturn;
}

// ─── Per-card visual properties based on angle offset from centre ─────────────
// Tuned for physical print depth: active card fully elevated, sides fade naturally
function getCardVisuals(angleDeg: number): {
  opacity: number;
  scale:   number;
  shadow:  string;
  zIndex:  number;
} {
  const abs = Math.abs(angleDeg);

  // Active / near-active: full elevation, strong physical shadow
  if (abs < 12) {
    return {
      opacity: 1,
      scale:   1.06,
      shadow:  '0 8px 24px rgba(0,0,0,0.12), 0 16px 48px rgba(0,0,0,0.08)',
      zIndex:  20,
    };
  }
  // First adjacent pair: slightly pulled back, mildly faded
  if (abs < 65) {
    const t = (abs - 12) / 53;
    return {
      opacity: 1 - t * 0.45,           // 1 → 0.55
      scale:   1.06 - t * 0.14,        // 1.06 → 0.92
      shadow:  `0 4px ${Math.round(16 - t * 10)}px rgba(0,0,0,0.08)`,
      zIndex:  15,
    };
  }
  // Second pair: visibly curved back, ~50% opacity
  if (abs < 120) {
    const t = (abs - 65) / 55;
    return {
      opacity: 0.55 - t * 0.18,        // 0.55 → 0.37
      scale:   0.92 - t * 0.05,        // 0.92 → 0.87
      shadow:  'none',
      zIndex:  10,
    };
  }
  // Back-facing / fully wrapped around: near-invisible
  const t = Math.min((abs - 120) / 60, 1);
  return {
    opacity: Math.max(0.37 - t * 0.37, 0),
    scale:   0.87,
    shadow:  'none',
    zIndex:  5,
  };
}

export default function CarouselStage({ carousel }: CarouselStageProps) {
  const {
    rotation,
    activeIndex,
    isDragging,
    goToCard,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onWheel,
  } = carousel;

  // Attach wheel listener as non-passive so e.preventDefault() works
  const stageRef = useRef<HTMLDivElement>(null);
  const onWheelRef = useRef(onWheel);
  onWheelRef.current = onWheel;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      // Synthesise a React-compatible WheelEvent shape the hook needs
      onWheelRef.current(e as unknown as React.WheelEvent);
    };
    el.addEventListener('wheel', handler, { passive: false });
    return () => el.removeEventListener('wheel', handler);
  }, []);

  return (
    <div ref={stageRef} style={{ width: '100%', height: '100vh' }}>
    <section
      className="carousel-stage"
      aria-label="Portfolio carousel"
      aria-roledescription="carousel"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      {/* 3D perspective container */}
      <div className="carousel-perspective">
        {/* The spinning ring */}
        <div
          className={`carousel-ring${isDragging ? ' is-dragging' : ''}`}
          style={{
            transform: `rotateY(${rotation}deg)`,
            width:     `${CARD_W_PX}px`,
            height:    `${CARD_H_PX}px`,
          }}
          role="list"
          aria-live="polite"
        >
          {CAROUSEL_CARDS.map((card, i) => {
            // Angle this card sits at on the ring (relative to the viewer)
            const cardAngleOnRing  = i * STEP_ANGLE;
            // Angle from viewer = ring rotation + card position
            const absoluteAngle   = rotation + cardAngleOnRing;
            const angleDelta      = normaliseAngle(absoluteAngle);

            const isActive = i === activeIndex;
            const { opacity, scale, shadow, zIndex } = getCardVisuals(angleDelta);

            const cardStyle: CSSProperties = {
              width:     `${CARD_W_PX}px`,
              height:    `${CARD_H_PX}px`,
              top:       '50%',
              left:      '50%',
              marginTop: `-${CARD_H_PX / 2}px`,
              marginLeft:`-${CARD_W_PX / 2}px`,
              transform: `rotateY(${cardAngleOnRing}deg) translateZ(${RADIUS_PX}px) scale(${scale})`,
              opacity,
              boxShadow: shadow,
              zIndex,
              cursor:    isActive ? 'default' : 'pointer',
            };

            return (
              <div
                key={card.id}
                className={`card${isActive ? ' is-active' : ''}`}
                style={cardStyle}
                role="listitem"
                aria-label={card.type === 'about' ? card.name : card.title}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => {
                  if (!isActive) goToCard(i);
                }}
                tabIndex={isActive ? 0 : -1}
              >
                {card.type === 'about' ? (
                  <AboutCard card={card} />
                ) : (
                  <ProjectCard card={card} isActive={isActive} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
    </div>
  );
}
