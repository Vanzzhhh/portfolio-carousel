import { CAROUSEL_CARDS } from '../data/carouselData';

interface NavDotsProps {
  activeIndex: number;
  goToCard:    (index: number) => void;
}

export default function NavDots({ activeIndex, goToCard }: NavDotsProps) {
  const activeCard = CAROUSEL_CARDS[activeIndex];
  const activeLabel = activeCard.type === 'about' ? 'About Me' : activeCard.title;

  return (
    <div className="carousel-footer">
      {/* Active card title */}
      <span className="active-label" aria-live="polite" aria-atomic="true">
        {activeLabel}
      </span>

      {/* Dot indicators */}
      <nav className="nav-dots" aria-label="Carousel navigation">
        {CAROUSEL_CARDS.map((card, i) => {
          const label = card.type === 'about' ? card.name : card.title;
          const isActive = i === activeIndex;
          return (
            <button
              key={card.id}
              className={`nav-dot${isActive ? ' is-active' : ''}`}
              aria-label={`Go to: ${label}`}
              aria-current={isActive ? 'true' : undefined}
              title={label}
              onClick={() => goToCard(i)}
            />
          );
        })}
      </nav>
    </div>
  );
}
