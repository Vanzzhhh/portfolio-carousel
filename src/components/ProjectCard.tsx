import { ProjectCardData } from '../data/carouselData';

interface ProjectCardProps {
  card:     ProjectCardData;
  isActive: boolean;
}

export default function ProjectCard({ card, isActive }: ProjectCardProps) {
  return (
    <div className="project-card">
      {/* Full-bleed project art */}
      <img
        src={card.image}
        alt={card.title}
        className="project-card__image"
        draggable={false}
      />

      {/* Very light top scrim */}
      <div className="project-card__overlay" aria-hidden="true" />

      {/* Top-right ↗ arrow badge — always visible */}
      <div className="project-card__arrow" aria-hidden="true">↗</div>

      {/* Active card: show title at bottom */}
      {isActive && (
        <div className="project-card__content">
          <h3 className="project-card__title">{card.title}</h3>
        </div>
      )}
    </div>
  );
}
