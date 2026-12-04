import { AboutCardData } from '../data/carouselData';

interface AboutCardProps {
  card: AboutCardData;
}

export default function AboutCard({ card }: AboutCardProps) {
  return (
    <div className="about-card">
      {/* Distressed monoprint / collage art background */}
      <div className="about-card__art" aria-hidden="true" />

      {/* Left red vertical bar */}
      <div className="about-card__redbar" aria-hidden="true" />

      {/* Top-right diagonal link arrow */}
      <div className="about-card__arrow" aria-hidden="true">↗</div>

      {/* Bottom name stamp */}
      <div className="about-card__name-stamp">
        <h2 className="about-card__name">{card.name}</h2>
        <p className="about-card__discipline">{card.discipline}</p>
      </div>
    </div>
  );
}
