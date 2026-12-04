// ─── Carousel Card Data ────────────────────────────────────────────────────
// All slide content, titles, badges, tags, and routes live here.
// Never hardcode card copy into components.

import petrolImg    from '../assets/card_petrol_pump.png';
import playoImg     from '../assets/card_playo.png';
import capitalImg   from '../assets/card_capital_circuit.png';
import foodImg      from '../assets/card_food_packaging.png';
import souparImg    from '../assets/card_soupar_branding.png';
import moodImg      from '../assets/card_mood_indigo.png';

export type CardType = 'about' | 'project';

export interface AboutCardData {
  id: string;
  type: 'about';
  name: string;
  discipline: string;
  email: string;
  location: string;
  tags: string[];
}

export interface ProjectCardData {
  id: string;
  type: 'project';
  title: string;
  description: string;
  badge: string;
  tags: string[];
  image: string;
  route: string;
}

export type CarouselCard = AboutCardData | ProjectCardData;

export const CAROUSEL_CARDS: CarouselCard[] = [
  // ── 0. About Me Business Card ──────────────────────────────────────────
  {
    id:         'about',
    type:       'about',
    name:       'Vansh Laddha',
    discipline: 'Service Designer',
    email:      'vansh@design.io',
    location:   'Mumbai, India',
    tags:       ['Service Design', 'UX Research', 'Systems Thinking'],
  },

  // ── 1. Petrol Pump Restructuring ────────────────────────────────────────
  {
    id:          'petrol-pump',
    type:        'project',
    title:       'Petrol Pump Restructuring',
    description: 'Reimagining the fuel station experience through service blueprinting and journey mapping.',
    badge:       'Service Design',
    tags:        ['Blueprinting', 'Field Research', 'Systems'],
    image:       petrolImg,
    route:       '#',
  },

  // ── 2. Playo Ergonomic Redesign ─────────────────────────────────────────
  {
    id:          'playo',
    type:        'project',
    title:       'Playo Ergonomic Redesign',
    description: 'A deep ergonomic audit and UX overhaul of India\'s leading sports court booking app.',
    badge:       'Product UX',
    tags:        ['Ergonomics', 'Mobile UX', 'Usability'],
    image:       playoImg,
    route:       '#',
  },

  // ── 3. Capital Circuit ──────────────────────────────────────────────────
  {
    id:          'capital-circuit',
    type:        'project',
    title:       'Capital Circuit',
    description: 'Brand identity for a fintech platform merging circuit-board aesthetics with urban finance.',
    badge:       'Branding',
    tags:        ['Identity', 'Fintech', 'Visual Design'],
    image:       capitalImg,
    route:       '#',
  },

  // ── 4. Food Packaging Design ────────────────────────────────────────────
  {
    id:          'food-packaging',
    type:        'project',
    title:       'Food Packaging Design',
    description: 'A cohesive packaging system for an artisan Indian food brand — shelf presence meets storytelling.',
    badge:       'Packaging',
    tags:        ['Print', 'Brand System', 'Retail'],
    image:       foodImg,
    route:       '#',
  },

  // ── 5. Soupar Branding ──────────────────────────────────────────────────
  {
    id:          'soupar',
    type:        'project',
    title:       'Soupar Branding',
    description: 'Full brand identity for Soupar — wordmark, colour system, and collateral for a modern Indian startup.',
    badge:       'Branding',
    tags:        ['Logo', 'Typography', 'Startup'],
    image:       souparImg,
    route:       '#',
  },

  // ── 6. Mood Indigo Main Website ─────────────────────────────────────────
  {
    id:          'mood-indigo',
    type:        'project',
    title:       'Mood Indigo Main Website',
    description: 'Redesign of Asia\'s largest college cultural festival website — immersive, bold, and responsive.',
    badge:       'Web Design',
    tags:        ['Festival', 'Responsive', 'UI Design'],
    image:       moodImg,
    route:       '#',
  },
];

// Geometry constants
export const CARD_COUNT   = CAROUSEL_CARDS.length;                     // 7
export const STEP_ANGLE   = 360 / CARD_COUNT;                          // ≈51.43°
export const CARD_W_PX    = 480;                                       // desktop card width
export const CARD_H_PX    = Math.round(CARD_W_PX * (2 / 3));          // 3:2 ratio → 320px
export const RADIUS_PX    = Math.round((CARD_W_PX / 2) / Math.tan(Math.PI / CARD_COUNT));
