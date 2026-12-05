import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Figma,
  PenTool,
  Image as ImageIcon,
  Film,
  Box,
  Gamepad2,
  Sparkles,
  Code2,
  Palette,
  Github,
  Terminal,
  Cpu,
} from 'lucide-react';
import StickerPeel from './components/StickerPeel';

// --- Fixed Material Symbols Link ---
const MaterialSymbolsLink = () => (
  <link 
    rel="stylesheet" 
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" 
  />
);

const Icon = ({ name, className = "", size = 48 }) => (
  <span 
    className={`material-symbols-rounded select-none flex items-center justify-center ${className}`} 
    style={{ 
      fontSize: size,
    }}
  >
    {name}
  </span>
);

// --- Domain Category Definitions ---
const DOMAINS = [
  { id: 'featured', label: 'Featured' },
  { id: 'uiux', label: 'UI/UX' },
  { id: 'visual', label: 'Visual Design' },
  { id: 'interactive', label: 'Interactive Media' }
];

// --- Minimal Domain Tag Formatter for Bottom Pills ---
const formatBottomPillTag = (tag) => {
  if (!tag) return '';
  const upper = tag.trim().toUpperCase();
  const minimalMap = {
    '3D GAME DESIGN': 'Game Design',
    'GAME DESIGN': 'Game Design',
    'INTERACTIVE MEDIA': 'Interaction',
    'INTERACTIVE': 'Interaction',
    'PHYSICAL COMPUTING': 'Computing',
    'AUGMENTED REALITY': 'AR',
    'UI/UX DESIGN': 'UI/UX',
    'UI/UX': 'UI/UX',
    'WEB DESIGN': 'Web',
    'VISUAL DESIGN': 'Visual',
    'VISUAL': 'Visual',
    'PRODUCT ERGONOMICS': 'Ergonomics',
    'PACKAGING DESIGN': 'Packaging',
    'PACKAGING': 'Packaging',
    'EDITORIAL & GRAPHIC DESIGN': 'Editorial',
    'EDITORIAL': 'Editorial',
    'ILLUSTRATION': 'Illustration',
    'ANALYTICS': 'Analytics',
  };
  if (minimalMap[upper]) {
    return minimalMap[upper];
  }
  return tag
    .replace(/\b3D\s+/i, '')
    .replace(/\s+MEDIA\b/i, '')
    .replace(/\s+DESIGN\b/i, '')
    .trim();
};

// --- Deep Black Card Drop Shadows (Original Formulation) ---
const dynamicBoxShadow = "inset 1.5px 1.5px 0px rgba(255, 255, 255, 0.9), 0px 32px 64px -12px rgba(0, 0, 0, 0.55), 0px 16px 30px -8px rgba(0, 0, 0, 0.38)";
const secondaryBoxShadow = "0 20px 45px -10px rgba(0, 0, 0, 0.30), 0 8px 18px -6px rgba(0, 0, 0, 0.20)";
const getProjectCardShadow = (project, isCenter = true) => isCenter ? dynamicBoxShadow : secondaryBoxShadow;

// --- Complete Curated Project Catalog ---
const ALL_PROJECTS = [
  { 
    type: 'project', 
    id: 'mood-indigo', 
    featured: true,
    domains: ['uiux', 'visual'],
    domainTags: ['UI/UX', 'WEB DESIGN', 'VISUAL'],
    catId: 'grphc', 
    category: 'UI/UX & WEB DESIGN',
    color: '79, 70, 229', // Deep Electric Indigo
    title: "Mood Indigo Website", 
    description: "Main website design and architecture for the Cultural College Fest of IIT Bombay — Mood Indigo 2025.",
    image: "/projects/mood-indigo-main-website/mood-indigo-main-website-cover.png",
    icon: "language",
    scrollImages: [
      { id: 'overview', title: '01 Overview', url: "/projects/mood-indigo-main-website/mood-indigo-main-website-overview.png" },
      { id: 'process', title: '02 Process', url: "/projects/mood-indigo-main-website/mood-indigo-main-website-process.png" },
      { id: 'final-build', title: '03 Final Build', url: "/projects/mood-indigo-main-website/mood-indigo-main-website-final-build.png" }
    ]
  },
  { 
    type: 'project', 
    id: 'capital-circuit', 
    featured: true,
    domains: ['interactive'],
    domainTags: ['3D GAME DESIGN', 'INTERACTIVE MEDIA'],
    catId: 'game', 
    category: '3D GAME DESIGN',
    color: '6, 182, 212', // Neon Cyberpunk Cyan
    title: "Capital Circuit", 
    description: "A 3D game design project with a fleshed out economy, featuring multiple economic loops and facets.",
    image: "/projects/capital-circuit/capital-circuit-cover.jpg",
    icon: "videogame_asset",
    scrollImages: [
      { id: 'overview', title: '01 Overview', url: "/projects/capital-circuit/capital-circuit-overview.png" },
      { id: 'gameplay', title: '02 Gameplay', url: "/projects/capital-circuit/capital-circuit-vid-1.mov", isVideo: true },
      { 
        id: 'process', 
        title: '03 Process', 
        url: "/projects/capital-circuit/capital-circuit-process.png",
        embed: (
          <iframe 
            frameBorder="0" 
            className="juxtapose w-full block border-0" 
            width="100%" 
            height="949" 
            src="https://cdn.knightlab.com/libs/juxtapose/latest/embed/index.html?uid=78c51c8c-a7f1-11f1-ba1b-0e6f42328d7d" 
            sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        )
      },
      { id: 'final-build', title: '04 Final Build', url: "/projects/capital-circuit/capital-circuit-final.png" }
    ]
  },
  { 
    type: 'name', 
    id: 'vansh', 
    featured: true,
    domains: ['featured'],
    color: '230, 46, 46', // Gothic Crimson Red
    title: 'ABOUT ME' 
  },
  { 
    type: 'project', 
    id: 'playo-redesign', 
    featured: true,
    domains: ['uiux'],
    domainTags: ['UI/UX DESIGN', 'PRODUCT ERGONOMICS'],
    catId: 'uiux', 
    category: 'UI/UX DESIGN',
    color: '16, 185, 129', // Playo Sports Emerald Green
    title: "Playo Ergonomic Redesign", 
    description: "An ergonomic and spatial user experience overhaul of the Playo sports booking application.",
    image: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-cover.png",
    icon: "sports_tennis",
    scrollImages: [
      { id: 'overview', title: '01 Overview', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-overview-1.png" },
      { id: 'overview-2', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-overview-2.png", hideNavButton: true },
      { id: 'research', title: '02 Research', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-research-1.png" },
      { id: 'research-2', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-research-2.png", hideNavButton: true },
      { id: 'research-3', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-research-3.png", hideNavButton: true },
      { id: 'insights', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-insights.png", hideNavButton: true },
      { id: 'redesign', title: '03 Redesign', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-redesign-1.png" },
      { id: 'redesign-2', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-redesign-2.png", hideNavButton: true },
      { id: 'redesign-3', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-redesign-3.png", hideNavButton: true },
      { id: 'redesign-4', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-redesign-4.png", hideNavButton: true },
      { id: 'validation', title: '04 Validation', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-validation.png" },
      { id: 'reflections', url: "/projects/playo-ergonomic-redesign/playo-ergonomic-redesign-reflection.png", hideNavButton: true }
    ]
  },
  { 
    type: 'project', 
    id: 'ruturas-packaging', 
    featured: true,
    domains: ['visual'],
    domainTags: ['PACKAGING', 'VISUAL DESIGN'],
    catId: 'grphc', 
    category: 'PACKAGING DESIGN',
    color: '217, 119, 6', // Natural Packaging Terracotta Amber
    title: "Ruturas Packaging", 
    description: "Brand identity, structural design, and visual packaging crafted for premium natural products.",
    image: "/projects/ruturas-packaging/ruturas-packaging-cover.png",
    icon: "inventory_2",
    scrollImages: [
      { id: 'overview', title: '01 Overview', url: "/projects/ruturas-packaging/ruturas-1.png" },
      { id: 'overview-2', url: "/projects/ruturas-packaging/ruturas-2.gif", hideNavButton: true },
      { id: 'overview-3', url: "/projects/ruturas-packaging/ruturas-3.png", hideNavButton: true },
      { id: 'pouches', title: '02 Pouches', url: "/projects/ruturas-packaging/ruturas-4.png" },
      { id: 'pouches-2', url: "/projects/ruturas-packaging/ruturas-5.png", hideNavButton: true },
      { id: 'pouches-3', url: "/projects/ruturas-packaging/ruturas-6.png", hideNavButton: true },
      { id: 'jar-label', title: '03 Jar Label', url: "/projects/ruturas-packaging/ruturas-7.png" },
      { id: 'jar-label-2', url: "/projects/ruturas-packaging/ruturas-8.png", hideNavButton: true },
      { id: 'jar-label-3', url: "/projects/ruturas-packaging/ruturas-9.png", hideNavButton: true }
    ]
  },
  { 
    type: 'project', 
    id: 'tails-and-tales', 
    featured: true,
    domains: ['visual'],
    domainTags: ['EDITORIAL', 'ILLUSTRATION'],
    catId: 'grphc', 
    category: 'EDITORIAL & GRAPHIC DESIGN',
    color: '249, 115, 22', // Storybook Sunset Coral Orange
    title: "Tails and Tales", 
    description: "An illustrated anthology of charming storybooks celebrating urban animal adventures.",
    image: "/projects/tails-and-tales/tails-and-tales-cover.png",
    icon: "auto_stories",
    scrollImages: [
      { id: 'overview', title: '01 Overview', url: "/projects/tails-and-tales/tails-and-tales-overview-1.png" },
      { id: 'overview-2', url: "/projects/tails-and-tales/tails-and-tales-overview-2.png", hideNavButton: true },
      { id: 'book-1', title: '02 Book 1', url: "/projects/tails-and-tales/tails-and-tales-bhaloo-1.png" },
      { id: 'book-1-2', url: "/projects/tails-and-tales/tails-and-tales-bhaloo-2.png", hideNavButton: true },
      { id: 'book-2', title: '03 Book 2', url: "/projects/tails-and-tales/tails-and-tales-cat-1.png" },
      { id: 'book-2-2', url: "/projects/tails-and-tales/tails-and-tales-cat-2.png", hideNavButton: true },
      { id: 'book-2-3', url: "/projects/tails-and-tales/tails-and-tales-cat-3.png", hideNavButton: true },
      { id: 'book-3', title: '04 Book 3', url: "/projects/tails-and-tales/tails-and-tales-apt-1.png" },
      { id: 'book-3-2', url: "/projects/tails-and-tales/tails-and-tales-apt-2.png", hideNavButton: true },
      { id: 'book-3-3', url: "/projects/tails-and-tales/tails-and-tales-apt-3.png", hideNavButton: true }
    ]
  },
  { 
    type: 'project', 
    id: 'aether-harp', 
    featured: false,
    domains: ['interactive'],
    domainTags: ['INTERACTIVE MEDIA', 'PHYSICAL COMPUTING'],
    catId: 'interactive', 
    category: 'INTERACTIVE MEDIA',
    color: '14, 165, 233', // Laser Sky Blue
    title: "Aether Harp", 
    description: "A contactless laser-based musical instrument responding to hand coordinates in real-time.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    icon: "waves",
    scrollImages: [
      { id: 'research', title: '01 Research', url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85" },
      { id: 'ideation', title: '02 Ideation', url: "/sticker.png", isGraphicAsset: true },
      { id: 'prototyping', title: '03 Prototyping', url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1600&q=85" },
      { id: 'reflections', title: '04 Reflections', url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=85" }
    ]
  },
  { 
    type: 'project', 
    id: 'holographic-sandbox', 
    featured: false,
    domains: ['interactive'],
    domainTags: ['AUGMENTED REALITY', 'INTERACTIVE'],
    catId: 'interactive', 
    category: 'INTERACTIVE MEDIA',
    color: '5, 150, 105', // Topography Emerald Green
    title: "Holographic Sandbox", 
    description: "An interactive augmented reality topography map reacting dynamically to physical sand sculpting.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    icon: "view_in_ar",
    scrollImages: [
      { id: 'research', title: '01 Research', url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85" },
      { id: 'ideation', title: '02 Ideation', url: "/sticker.png", isGraphicAsset: true },
      { id: 'prototyping', title: '03 Prototyping', url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85" },
      { id: 'reflections', title: '04 Reflections', url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1600&q=85" }
    ]
  },
  { 
    type: 'project', 
    id: 'aether-dashboard', 
    featured: false,
    domains: ['uiux'],
    domainTags: ['UI/UX DESIGN', 'ANALYTICS'],
    catId: 'uiux', 
    category: 'UI/UX DESIGN',
    color: '139, 92, 246', // Analytics Purple
    title: "Aether Dashboard", 
    description: "A highly customizable visualization panel engineered for decentralized node operators.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    icon: "analytics",
    scrollImages: [
      { id: 'research', title: '01 Research', url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85" },
      { id: 'ideation', title: '02 Ideation', url: "/sticker.png", isGraphicAsset: true },
      { id: 'prototyping', title: '03 Prototyping', url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=85" },
      { id: 'reflections', title: '04 Reflections', url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1600&q=85" }
    ]
  }
];

const defaultScrollImages = [
  { id: 'research', title: '01 Research', url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85" },
  { id: 'ideation', title: '02 Ideation', url: "/sticker.png", isGraphicAsset: true },
  { id: 'prototyping', title: '03 Prototyping', url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1600&q=85" },
  { id: 'reflections', title: '04 Reflections', url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=85" }
];

// --- Curated Artworks for Other Works Infinite Canvas ---
const OW_COL_WIDTH = 220;
const OW_COL_GAP = 24;
const OW_ROW_GAP = 24;
const OW_CENTER = 1500;

const otherWorksColumns = [
  [
    { file: '1.png', title: '1', natW: 1024, natH: 1024 },
    { file: '23rd aug 2.png', title: '23rd Aug 2', natW: 2480, natH: 3100 },
    { file: 'donut.1.gif', title: 'Donut', natW: 480, natH: 480 },
  ],
  [
    { file: 'goose.8.gif', title: 'Goose', natW: 480, natH: 480 },
    { file: 'I fw space.gif', title: 'I fw Space', natW: 480, natH: 598 },
    { file: '10.png', title: '10', natW: 1024, natH: 1024 },
  ],
  [
    { file: 'high_con.png', title: 'High Con', natW: 2000, natH: 2471 },
    { file: 'human.5.gif', title: 'Human', natW: 480, natH: 480 },
    { file: 'anim book layout.png', title: 'Anim Book Layout', natW: 1024, natH: 1024 },
  ],
  [
    { file: '👐.gif', title: 'Hands', natW: 480, natH: 598 },
    { file: 'Made some fun (ethnic) visuals for Jazbaat by @pineappleexpress.music on @touchdesigner.gif', title: 'Jazbaat Visuals', natW: 360, natH: 640 },
  ],
];

const otherWorksData = otherWorksColumns.flatMap((colItems, colIdx) => {
  const sized = colItems.map((item) => ({
    ...item,
    width: OW_COL_WIDTH,
    height: Math.round(OW_COL_WIDTH * (item.natH / item.natW)),
  }));
  const totalColHeight = sized.reduce((sum, item) => sum + item.height, 0) + OW_ROW_GAP * (sized.length - 1);
  let currentY = OW_CENTER - totalColHeight / 2;
  const totalGridWidth = otherWorksColumns.length * OW_COL_WIDTH + (otherWorksColumns.length - 1) * OW_COL_GAP;
  const x = OW_CENTER - totalGridWidth / 2 + colIdx * (OW_COL_WIDTH + OW_COL_GAP) + OW_COL_WIDTH / 2;

  return sized.map((item, rowIdx) => {
    const y = currentY + item.height / 2;
    currentY += item.height + OW_ROW_GAP;
    return {
      id: `ow-${colIdx}-${rowIdx}`,
      x,
      y,
      width: item.width,
      height: item.height,
      title: item.title,
      image: `/other-works/${encodeURI(item.file)}`,
    };
  });
});

// --- Interactive Grid Background Component ---
const InteractiveGrid = () => {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -1000, y: -1000 });
  const points = useRef([]);
  const animationFrame = useRef();

  const GRID_SPACING = 30;
  const MOUSE_RADIUS = 200; 
  const ATTRACTION_STRENGTH = 0.35; 
  const RELAX_SPEED = 0.08; 

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width, height, rows, cols;

    const initGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cols = Math.ceil(width / GRID_SPACING) + 1;
      rows = Math.ceil(height / GRID_SPACING) + 1;

      points.current = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          points.current.push({
            originX: x * GRID_SPACING,
            originY: y * GRID_SPACING,
            currentX: x * GRID_SPACING,
            currentY: y * GRID_SPACING,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      ctx.strokeStyle = width < 768 ? 'rgba(0, 0, 0, 0.085)' : 'rgba(0, 0, 0, 0.055)'; 
      ctx.lineWidth = 1;

      points.current.forEach((p) => {
        const dx = mouse.current.x - p.originX;
        const dy = mouse.current.y - p.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_RADIUS) {
          const power = Math.pow((MOUSE_RADIUS - dist) / MOUSE_RADIUS, 2);
          const targetX = p.originX + dx * power * ATTRACTION_STRENGTH;
          const targetY = p.originY + dy * power * ATTRACTION_STRENGTH;
          
          p.currentX += (targetX - p.currentX) * 0.15;
          p.currentY += (targetY - p.currentY) * 0.15;
        } else {
          p.currentX += (p.originX - p.currentX) * RELAX_SPEED;
          p.currentY += (p.originY - p.currentY) * RELAX_SPEED;
        }
      });

      for (let y = 0; y < rows; y++) {
        ctx.moveTo(points.current[y * cols].currentX, points.current[y * cols].currentY);
        for (let x = 1; x < cols; x++) {
          const p = points.current[y * cols + x];
          ctx.lineTo(p.currentX, p.currentY);
        }
      }
      for (let x = 0; x < cols; x++) {
        ctx.moveTo(points.current[x].currentX, points.current[x].currentY);
        for (let y = 1; y < rows; y++) {
          const p = points.current[y * cols + x];
          ctx.lineTo(p.currentX, p.currentY);
        }
      }

      ctx.stroke();
      animationFrame.current = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e) => {
      if (e.touches?.[0]) {
        mouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const handleTouchEnd = () => {
      mouse.current = { x: -1000, y: -1000 };
    };

    initGrid();
    draw();

    window.addEventListener('resize', initGrid);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('resize', initGrid);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      cancelAnimationFrame(animationFrame.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none" 
      style={{ background: 'transparent' }}
    />
  );
};

// --- Custom Interactive Cursor Component ---
// Default: 3D Pointing Hand | Hover Clickable: Red !? Exclamation & Question Mark
// Disappears when a sticker is being held/dragged
const MickeyCursor = () => {
  const cursorRef = useRef(null);
  const handRef = useRef(null);
  const clickableRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return; // Ignore touch screens

    const el = cursorRef.current;
    const handEl = handRef.current;
    const clickableEl = clickableRef.current;
    if (!el || !handEl || !clickableEl) return;

    let mouseX = -100;
    let mouseY = -100;
    let isHover = false;
    let isDown = false;
    let isVisible = false;
    let isHoldingSticker = false;

    const updateTransform = () => {
      if (isHoldingSticker) {
        el.style.opacity = '0';
        return;
      }
      const scale = isDown ? 0.88 : 1.0;
      el.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${scale})`;
      
      if (isHover) {
        handEl.style.opacity = '0';
        handEl.style.transform = 'scale(0.6) rotate(10deg)';
        clickableEl.style.opacity = '1';
        clickableEl.style.transform = 'scale(1.05) rotate(-4deg)';
      } else {
        handEl.style.opacity = '1';
        handEl.style.transform = 'scale(1.0) rotate(0deg)';
        clickableEl.style.opacity = '0';
        clickableEl.style.transform = 'scale(0.6) rotate(-15deg)';
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible && !isHoldingSticker) {
        isVisible = true;
        el.style.opacity = '1';
      }
      
      const target = e.target;
      const isPill = Boolean(
        target && (
          target.closest('[data-cursor-finger="true"]') ||
          target.closest('[data-pill="true"]')
        )
      );

      isHover = !isPill && Boolean(
        target && (
          target.closest('button') ||
          target.closest('a') ||
          target.closest('.cursor-pointer') ||
          target.closest('[role="button"]') ||
          target.closest('.card-container') ||
          target.closest('.sticker-peel') ||
          target.closest('.sticker-peel-hit') ||
          target.closest('.sticker-peel-canvas') ||
          target.closest('[data-clickable="true"]') ||
          target.closest('input') ||
          target.closest('select') ||
          target.closest('textarea') ||
          target.tagName === 'BUTTON' ||
          target.tagName === 'A'
        )
      );

      updateTransform();
    };

    const onPointerDown = (e) => {
      const target = e.target;
      if (
        target && (
          target.closest('.sticker-peel') ||
          target.closest('.sticker-peel-hit') ||
          target.closest('.sticker-peel-canvas')
        )
      ) {
        isHoldingSticker = true;
        el.style.opacity = '0';
      }
    };

    const onPointerUp = () => {
      if (isHoldingSticker) {
        isHoldingSticker = false;
        if (isVisible) el.style.opacity = '1';
        updateTransform();
      }
    };

    const onMouseDown = (e) => {
      isDown = true;
      const target = e.target;
      if (
        target && (
          target.closest('.sticker-peel') ||
          target.closest('.sticker-peel-hit') ||
          target.closest('.sticker-peel-canvas')
        )
      ) {
        isHoldingSticker = true;
        el.style.opacity = '0';
      }
      updateTransform();
    };

    const onMouseUp = () => {
      isDown = false;
      if (isHoldingSticker) {
        isHoldingSticker = false;
        if (isVisible) el.style.opacity = '1';
      }
      updateTransform();
    };

    const onMouseLeave = () => {
      isVisible = false;
      el.style.opacity = '0';
    };

    const onMouseEnter = () => {
      if (!isHoldingSticker) {
        isVisible = true;
        el.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointerup', onPointerUp, true);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointerup', onPointerUp, true);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-11 h-11 pointer-events-none z-[99999] opacity-0 will-change-transform"
      style={{
        transform: 'translate3d(-100px, -100px, 0)',
        transition: 'transform 0.04s ease-out, opacity 0.15s ease',
      }}
    >
      {/* 1. Default Cursor: 3D Pointing Hand (Fingertip hotspot aligned at 0, 0) */}
      <img 
        ref={handRef}
        src="/cursor-hand.png" 
        alt="Pointing Hand Cursor" 
        className="w-11 h-11 max-w-none select-none pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.25)] absolute top-0 left-0 transition-all duration-150 ease-out origin-top-left" 
        style={{
          width: '44px',
          height: '44px',
          maxWidth: 'none',
          transformOrigin: '15px 1px',
          marginLeft: '-15px',
          marginTop: '-1px',
        }}
      />

      {/* 2. Clickable Hover Cursor: Red Exclamation & Question Mark !? (Hotspot aligned at 0, 0) */}
      <img 
        ref={clickableRef}
        src="/cursor-clickable.png" 
        alt="Clickable Exclamation Question Mark Cursor" 
        className="w-11 h-11 max-w-none select-none pointer-events-none drop-shadow-[0_4px_10px_rgba(230,46,46,0.35)] absolute top-0 left-0 transition-all duration-150 ease-out opacity-0 origin-top-left" 
        style={{
          width: '44px',
          height: '44px',
          maxWidth: 'none',
          transformOrigin: '10px 3px',
          marginLeft: '-10px',
          marginTop: '-3px',
        }}
      />
    </div>
  );
};

// --- Custom 3D Holographic Card Cursor Tilt Hook ---
const useHoloTilt = (active = true, isGrid = false) => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ 
    x: 0, 
    y: 0, 
    glareX: 50, 
    glareY: 50, 
    sheenX: 0, 
    sheenY: 0, 
    angle: 115, 
    opacity: 0 
  });

  useEffect(() => {
    if (!active) {
      setTilt({ x: 0, y: 0, glareX: 50, glareY: 50, sheenX: 0, sheenY: 0, angle: 115, opacity: 0 });
      return;
    }

    const card = ref.current;
    if (!card) return;

    let rafId = null;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;

      const distX = e.clientX - cardCenterX;
      const distY = e.clientY - cardCenterY;

      // Active proximity radius around the card
      const threshold = Math.max(rect.width, rect.height) * (isGrid ? 1.3 : 1.6);
      const dist = Math.sqrt(distX * distX + distY * distY);

      if (dist < threshold) {
        const normX = Math.max(-1, Math.min(1, distX / (rect.width * 0.8)));
        const normY = Math.max(-1, Math.min(1, distY / (rect.height * 0.8)));

        // Max tilt angles to face the cursor
        const maxAngle = isGrid ? 12 : 16;
        const rotY = normX * maxAngle;
        const rotX = -normY * maxAngle;

        // Dynamic light reflection coordinates & glare angle
        const glareX = 50 + normX * 40;
        const glareY = 50 + normY * 40;
        const sheenX = -normX * 45; // Sheen beam sweeps opposite to tilt angle
        const sheenY = -normY * 45;
        const angle = 115 + normX * 35 + normY * 20;
        const glareOpacity = Math.max(0, 1 - dist / threshold) * 0.65;

        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          setTilt({ x: rotX, y: rotY, glareX, glareY, sheenX, sheenY, angle, opacity: glareOpacity });
        });
      } else {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          setTilt({ x: 0, y: 0, glareX: 50, glareY: 50, sheenX: 0, sheenY: 0, angle: 115, opacity: 0 });
        });
      }
    };

    const handleMouseLeave = () => {
      setTilt({ x: 0, y: 0, glareX: 50, glareY: 50, sheenX: 0, sheenY: 0, angle: 115, opacity: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [active, isGrid]);

  return { ref, tilt };
};

// --- Dynamic Specular Light Highlight Overlay (Soft & Subtle Translucent Glass Sheen) ---
const HoloHighlightOverlay = ({ tilt, active = true }) => {
  if (!active) return null;

  return (
    <div 
      className="absolute inset-0 pointer-events-none rounded-2xl md:rounded-3xl transition-opacity duration-200 z-30 overflow-hidden"
      style={{ opacity: tilt.opacity }}
    >
      {/* 1. Soft Ambient Sheen Reflection */}
      <div 
        className="absolute -inset-[50%] pointer-events-none transition-transform duration-75"
        style={{
          background: `linear-gradient(${tilt.angle}deg, 
            transparent 15%, 
            rgba(255, 255, 255, 0.02) 30%, 
            rgba(255, 255, 255, 0.10) 45%, 
            rgba(255, 255, 255, 0.18) 50%, 
            rgba(255, 255, 255, 0.10) 55%, 
            rgba(255, 255, 255, 0.02) 70%, 
            transparent 85%)`,
          transform: `translate3d(${tilt.sheenX * 0.75}%, ${tilt.sheenY * 0.75}%, 0)`,
          mixBlendMode: 'overlay',
        }}
      />

      {/* 2. Soft Specular Diagonal Glare Beam / Light Slash */}
      <div 
        className="absolute -inset-[60%] pointer-events-none transition-transform duration-75"
        style={{
          background: `linear-gradient(${tilt.angle}deg, 
            transparent 22%, 
            rgba(255, 255, 255, 0.03) 36%, 
            rgba(255, 255, 255, 0.22) 46%, 
            rgba(255, 255, 255, 0.42) 50%, 
            rgba(255, 255, 255, 0.22) 54%, 
            rgba(255, 255, 255, 0.03) 64%, 
            transparent 78%)`,
          transform: `translate3d(${tilt.sheenX}%, ${tilt.sheenY}%, 0)`,
          mixBlendMode: 'screen',
        }}
      />

      {/* 3. Subtle Soft Specular Glow at Cursor Point */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.12) 32%, transparent 68%)`,
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
};

const CustomStyles = () => (
  <style>
    {`
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=UnifrakturMaguntia&family=Urbanist:wght@800;900&display=swap');
      
      /* Globally relaxed letter spacing (+50%) */
      body, button, nav, p:not(.about-prose), .urbanist-text {
        font-family: 'Urbanist', sans-serif !important;
        font-weight: 900 !important;
        letter-spacing: -0.04em !important;
        -webkit-font-smoothing: antialiased;
      }

      /* Manrope across all project and page titles (preserving red Gothic name card) */
      h1:not(.gothic-text), h2, h3, .title-font {
        font-family: 'Manrope', sans-serif !important;
        font-weight: 800 !important;
        letter-spacing: -0.025em !important;
        -webkit-font-smoothing: antialiased;
      }

      /* Clean editorial readability for About Me prose and lists */
      .about-prose {
        font-family: 'Manrope', sans-serif !important;
        font-weight: 500 !important;
        letter-spacing: -0.015em !important;
        -webkit-font-smoothing: antialiased;
      }

      html {
        background-color: #ffffff;
        margin: 0;
        padding: 0;
        overflow-x: clip;
      }

      body {
        background-color: transparent;
        margin: 0;
        padding: 0;
        overflow-x: clip;
      }

      @media (max-width: 767px) {
        html, body {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        html::-webkit-scrollbar,
        body::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
      }

      .vignette {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        background: radial-gradient(circle, transparent 60%, rgba(0,0,0,0.06) 100%);
        z-index: 100;
      }

      .gothic-text {
        font-family: 'UnifrakturMaguntia', cursive !important;
        color: #e62e2e;
        line-height: 1.1;
        letter-spacing: -0.02em !important;
      }

      /* Base container dimensions for project cards (4:3 aspect ratio) */
      .card-container {
        position: relative;
        width: 228px;
        height: 171px;
        aspect-ratio: 4 / 3;
        transform-style: preserve-3d;
      }

      /* Compact dimensions for 2D Grid Mode (4:3 aspect ratio) */
      .card-container.grid-size {
        width: 150px;
        height: 112.5px;
        aspect-ratio: 4 / 3;
      }

      @media (min-width: 768px) {
        .card-container {
          width: 380px;
          height: 285px;
          aspect-ratio: 4 / 3;
        }
        .card-container.grid-size {
          width: 220px;
          height: 165px;
          aspect-ratio: 4 / 3;
        }
      }

      .card-depth {
        border: 1px solid rgba(0, 0, 0, 0.06);
        transform-style: preserve-3d;
      }

      .material-symbols-rounded {
        font-family: 'Material Symbols Rounded' !important;
        font-variation-settings: 'FILL' 1, 'wght' 700, 'GRAD' 0, 'opsz' 48 !important;
        display: inline-block;
        line-height: 1;
        text-transform: none;
        letter-spacing: normal !important;
        word-wrap: normal;
        white-space: nowrap;
        direction: ltr;
      }

      /* Clean Flat Sticker (No Drop Shadow) */
      .sticker-shadow {
        will-change: transform, opacity;
      }

      /* Hide default cursor on desktop to let Mickey Mouse Glove cursor take over */
      @media (pointer: fine) {
        body, button, a, div, input, select, textarea, canvas, span {
          cursor: none !important;
        }
      }
    `}
  </style>
);

// --- Random Multi-Sticker Spawn Helper (4 Safe Quadrants Avoiding Ring, Pills & Controls) ---
const getRandomStickerPositions = (w, h, count = 4) => {
  const randRange = (min, max) => Math.round(min + Math.random() * (max - min));

  const zones = w < 768
    ? [
        // Mobile: 4 clean non-overlapping quadrants above & below the carousel ring
        { xMin: -w * 0.29, xMax: -w * 0.19, yMin: -h * 0.245, yMax: -h * 0.19 },
        { xMin:  w * 0.19, xMax:  w * 0.29, yMin: -h * 0.245, yMax: -h * 0.19 },
        { xMin: -w * 0.30, xMax: -w * 0.20, yMin:  h * 0.155, yMax:  h * 0.19 },
        { xMin:  w * 0.20, xMax:  w * 0.30, yMin:  h * 0.155, yMax:  h * 0.19 },
      ]
    : [
        // Desktop: 4 outer corners/quadrants clear of carousel ring, top domain pills, bottom footer & Grid View button
        { xMin: -w * 0.43, xMax: -w * 0.31, yMin: -h * 0.33, yMax: -h * 0.25 },
        { xMin:  w * 0.31, xMax:  w * 0.43, yMin: -h * 0.33, yMax: -h * 0.25 },
        { xMin: -w * 0.42, xMax: -w * 0.24, yMin:  h * 0.27, yMax:  h * 0.37 },
        { xMin:  w * 0.22, xMax:  w * 0.34, yMin:  h * 0.26, yMax:  h * 0.34 },
      ];

  // Shuffle zones so stickers appear in fresh positions on each load
  const shuffled = [...zones];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return Array.from({ length: count }, (_, idx) => {
    const z = shuffled[idx % shuffled.length];
    return {
      pos: { x: randRange(z.xMin, z.xMax), y: randRange(z.yMin, z.yMax) },
      rot: Math.round(-16 + Math.random() * 32),
    };
  });
};

const PortfolioApp = () => {
  const [view, setView] = useState('home'); 
  const [activeProject, setActiveProject] = useState(null);
  const [activeDomain, setActiveDomain] = useState('featured');
  const [hasLoaded, setHasLoaded] = useState(false);
  const [layoutMode, setLayoutMode] = useState('3d');
  const [activeScrollSection, setActiveScrollSection] = useState(null);
  const [selectedOtherWork, setSelectedOtherWork] = useState(null);
  const otherWorkPointerStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (view !== 'other-works') {
      setSelectedOtherWork(null);
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedOtherWork(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view]);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));
  const isMobile = viewport.w < 768;

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const ringItems = useMemo(() => {
    if (activeDomain === 'featured') {
      return ALL_PROJECTS.filter(p => p.featured);
    }
    return ALL_PROJECTS.filter(p => p.domains && p.domains.includes(activeDomain));
  }, [activeDomain]);

  const [activeIndex, setActiveIndex] = useState(() => {
    const featuredItems = ALL_PROJECTS.filter(p => p.featured);
    const nameIdx = featuredItems.findIndex(p => p.type === 'name');
    return nameIdx !== -1 ? nameIdx : 0;
  });

  const scrollTimeout = useRef(null);
  const canvasBoundsRef = useRef(null);

  useEffect(() => {
    if (activeDomain === 'featured') {
      const nameIdx = ringItems.findIndex(p => p.type === 'name');
      setActiveIndex(nameIdx !== -1 ? nameIdx : 0);
    } else {
      setActiveIndex(0);
    }
  }, [activeDomain, ringItems]);

  // Track active scroll section for sticky navigation in project detail
  useEffect(() => {
    if (view !== 'project-detail') return;
    const navItems = (activeProject?.scrollImages || defaultScrollImages).filter(item => item.title && !item.hideNavButton);
    if (navItems.length > 0 && !activeScrollSection) {
      setActiveScrollSection(navItems[0].id);
    }

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveScrollSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view, activeProject, activeScrollSection]);

  useEffect(() => {
    if (activeProject) {
      const firstSection = (activeProject.scrollImages || defaultScrollImages).find(item => item.title && !item.hideNavButton);
      if (firstSection) setActiveScrollSection(firstSection.id);
    }
  }, [activeProject]);

  // 4 functional interactive stickers spawning across safe zones outside the ring
  const [stickerPlacements] = useState(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    return getRandomStickerPositions(w, h, 4);
  });

  const stickerConfigs = useMemo(() => {
    const primaryW = isMobile ? Math.round(Math.min(138, viewport.w * 0.34)) : 270;
    const secondaryW = isMobile ? Math.round(Math.min(124, viewport.w * 0.31)) : 245;
    return [
      // Sticker 1: Other Works (Routes to Other Works page)
      {
        id: 'sticker-other-works',
        imageSrc: '/stickers/other-works-sticker.png',
        width: primaryW,
        rotate: stickerPlacements[0].rot,
        finish: 'holo',
        initialPosition: stickerPlacements[0].pos,
        onClick: () => setView('other-works'),
      },
      // Sticker 2: Instagram (Redirects to @_vnsshh)
      {
        id: 'sticker-instagram',
        imageSrc: '/stickers/instagram-sticker.png',
        width: secondaryW,
        rotate: stickerPlacements[1].rot,
        finish: 'gloss',
        initialPosition: stickerPlacements[1].pos,
        onClick: () => window.open('https://www.instagram.com/_vnsshh', '_blank', 'noopener,noreferrer'),
      },
      // Sticker 3: BSMNT (Redirects to https://www.instagram.com/bsmnt.ind)
      {
        id: 'sticker-bsmnt',
        imageSrc: '/stickers/bsmnt-sticker.png',
        width: primaryW,
        rotate: stickerPlacements[2].rot,
        finish: 'holo',
        initialPosition: stickerPlacements[2].pos,
        onClick: () => window.open('https://www.instagram.com/bsmnt.ind', '_blank', 'noopener,noreferrer'),
      },
      // Sticker 4: CV (Redirects to Google Drive CV)
      {
        id: 'sticker-cv',
        imageSrc: '/stickers/cv-sticker.png',
        width: secondaryW,
        rotate: stickerPlacements[3].rot,
        finish: 'gloss',
        initialPosition: stickerPlacements[3].pos,
        onClick: () => window.open('https://drive.google.com/file/d/1RRHD995OhDB1718YBeK-jeGrsEcpa1p9/view?usp=sharing', '_blank', 'noopener,noreferrer'),
      }
    ];
  }, [stickerPlacements, isMobile, viewport.w]);

  const dynamicBoxShadow = "inset 1.5px 1.5px 0px rgba(255, 255, 255, 0.9), 0px 32px 64px -12px rgba(0, 0, 0, 0.55), 0px 16px 30px -8px rgba(0, 0, 0, 0.38)";

  useEffect(() => {
    const timer = setTimeout(() => setHasLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMobile && layoutMode !== '3d') {
      setLayoutMode('3d');
    }
  }, [isMobile, layoutMode]);

  const effectiveLayoutMode = isMobile ? '3d' : layoutMode;

  const PAPER_FLIPS = ['scale(1, 1)', 'scale(-1, 1)', 'scale(1, -1)', 'scale(-1, -1)'];
  const [paperFlip, setPaperFlip] = useState(() => PAPER_FLIPS[Math.floor(Math.random() * PAPER_FLIPS.length)]);
  const isFirstPaperMount = useRef(true);

  useEffect(() => {
    if (isFirstPaperMount.current) {
      isFirstPaperMount.current = false;
      return;
    }
    setPaperFlip((prev) => {
      const choices = PAPER_FLIPS.filter((f) => f !== prev);
      return choices[Math.floor(Math.random() * choices.length)];
    });
  }, [view, activeProject?.id, activeDomain, effectiveLayoutMode]);

  useEffect(() => {
    if (view !== 'home' && view !== 'other-works') {
      document.body.style.overflow = '';
      document.body.style.overflowX = 'clip';
      return;
    }
    
    if (view === 'home' && effectiveLayoutMode === '2d') {
      document.body.style.overflow = '';
      document.body.style.overflowX = 'clip';
    } else {
      document.body.style.overflow = 'hidden';
    }

    const handleWheel = (e) => {
      if (!hasLoaded) return;
      if (scrollTimeout.current) return;
      if (Math.abs(e.deltaY) > 15) {
        if (view === 'home' && effectiveLayoutMode === '3d') {
          if (e.deltaY > 0) {
            setActiveIndex(prev => (prev + 1) % ringItems.length);
          } else if (e.deltaY < 0) {
            setActiveIndex(prev => (prev - 1 + ringItems.length) % ringItems.length);
          }
        }
        scrollTimeout.current = setTimeout(() => { scrollTimeout.current = null; }, 500); 
      }
    };

    let touchStartX = null;
    const handleTouchStart = (e) => {
      if (!hasLoaded || view !== 'home' || effectiveLayoutMode !== '3d') return;
      if (e.target?.closest?.('.sticker-peel-hit')) return;
      touchStartX = e.touches?.[0]?.clientX ?? null;
    };
    const handleTouchEnd = (e) => {
      if (touchStartX === null || view !== 'home' || effectiveLayoutMode !== '3d') return;
      const endX = e.changedTouches?.[0]?.clientX;
      if (typeof endX === 'number') {
        const dx = endX - touchStartX;
        if (dx < -36) {
          setActiveIndex(prev => (prev + 1) % ringItems.length);
        } else if (dx > 36) {
          setActiveIndex(prev => (prev - 1 + ringItems.length) % ringItems.length);
        }
      }
      touchStartX = null;
    };

    window.addEventListener('wheel', handleWheel);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      document.body.style.overflow = '';
      document.body.style.overflowX = 'clip';
    };
  }, [view, activeIndex, hasLoaded, effectiveLayoutMode, ringItems.length]);

  const gridItems = useMemo(() => [
    ...ringItems.filter(item => item.type === 'name'),
    ...ringItems.filter(item => item.type !== 'name')
  ], [ringItems]);

  const Logo = () => (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-auto">
      <div className="w-11 h-11 md:w-14 md:h-14 rounded-full border-[3px] md:border-[3.5px] border-zinc-800 flex flex-col items-center justify-center shadow-sm">
        <div className="flex gap-2 md:gap-2.5">
          <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-zinc-800 rounded-full" />
          <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-zinc-800 rounded-full" />
        </div>
      </div>
    </div>
  );

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen text-zinc-900 selection:bg-red-100 relative">
      <MaterialSymbolsLink />
      <CustomStyles />
      <MickeyCursor />

      {/* Paper Texture Layer (Behind Interactive Grid, 10% Opacity, Randomly Flips Per Page) */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('/textures/Texturelabs_Paper_143S.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.1,
          transform: paperFlip,
        }}
      />

      {/* Interactive Grid Canvas Background */}
      <InteractiveGrid />

      {/* Interactive WebGL 3D Sticker Peel Layer */}
      {view === 'home' && (
        <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden w-full h-full">
          {stickerConfigs.map((st) => (
            <StickerPeel
              key={st.id}
              imageSrc={st.imageSrc}
              width={st.width}
              rotate={st.rotate}
              finish={st.finish}
              peelBackHoverPct={25}
              peelBackActivePct={40}
              lightingIntensity={0.8}
              initialPosition={st.initialPosition}
              draggable={true}
              followPointer={true}
              onClick={st.onClick}
            />
          ))}
        </div>
      )}
      
      <div className="vignette" />
      
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: hasLoaded ? 1 : 0, y: hasLoaded ? 0 : -20 }}
        transition={{ delay: 1.0, duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full p-4 md:px-12 md:py-8 flex items-center z-50 pointer-events-none ${
          view === 'project-detail' || view === 'about' ? 'justify-start' : 'justify-center'
        }`}
      >
        <motion.button 
          layout="position"
          transition={{ type: "spring", stiffness: 220, damping: 28 }}
          onClick={() => { setView('home'); window.scrollTo(0, 0); }} 
          className="hover:scale-110 active:scale-95 transition-transform pointer-events-auto" 
          title="Home"
        >
          <Logo />
        </motion.button>
      </motion.header>

      {/* Carousel Domain Category Filter Pills */}
      {view === 'home' && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: hasLoaded ? 1 : 0, y: hasLoaded ? 0 : -10 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="fixed top-20 md:top-28 left-0 w-full flex justify-center items-center px-3 z-40 pointer-events-none select-none"
        >
          <div 
            data-cursor-finger="true" 
            data-pill="true" 
            style={{ backgroundColor: '#ffffff' }}
            className="relative flex items-center gap-0.5 md:gap-1 bg-white p-1 md:p-1.5 rounded-full border border-zinc-200/80 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.05),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,0.04)] pointer-events-auto max-w-full overflow-x-auto"
          >
            {DOMAINS.map((domain) => {
              const isActive = activeDomain === domain.id;
              return (
                <button
                  key={domain.id}
                  data-cursor-finger="true"
                  data-pill="true"
                  onClick={() => {
                    setActiveDomain(domain.id);
                    if (domain.id === 'featured') {
                      const featuredItems = ALL_PROJECTS.filter(p => p.featured);
                      const nameIdx = featuredItems.findIndex(p => p.type === 'name');
                      setActiveIndex(nameIdx !== -1 ? nameIdx : 0);
                    } else {
                      setActiveIndex(0);
                    }
                  }}
                  style={isActive ? { backgroundColor: '#18181b', color: '#ffffff' } : { backgroundColor: 'transparent' }}
                  className={`relative px-2.5 py-1.5 sm:px-3 md:px-4 md:py-2 rounded-full text-[9.5px] sm:text-[10.5px] md:text-xs font-black uppercase tracking-tight md:tracking-wider whitespace-nowrap transition-all duration-200 active:scale-95 ${
                    isActive
                      ? 'bg-zinc-900 text-white shadow-[0_4px_14px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.35),inset_0_-1px_2px_rgba(0,0,0,0.6)] border border-zinc-700/50'
                      : 'text-zinc-500 hover:text-zinc-900 border border-transparent'
                  }`}
                >
                  <span className="relative z-10 select-none">{domain.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.47, ease: [0.22, 1, 0.36, 1] }}
              className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden pointer-events-none"
              style={{ perspective: '2000px' }}
            >
              {effectiveLayoutMode === '3d' ? (
                /* 3D Cylinder Carousel Stage with 6 Projects + About Me */
                <motion.div 
                  initial={{ opacity: 0, scale: 1.0 }}
                  animate={{ opacity: 1, scale: isMobile ? 1 : 1.25 }}
                  exit={{ opacity: 0, scale: 1.0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="w-full relative h-[320px] md:h-[600px] flex items-center justify-center"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: 'rotateX(12deg) rotateY(0deg)', 
                  }}
                >
                  {ringItems.map((item, index) => {
                    let offset = index - activeIndex;

                    const totalItems = ringItems.length;
                    if (offset > totalItems / 2) {
                      offset -= totalItems;
                    } else if (offset < -totalItems / 2) {
                      offset += totalItems;
                    }

                    const isCenter = offset === 0;
                    const radius = isMobile ? Math.round(viewport.w * 0.62) : 620; 
                    const angleSpacing = 360 / totalItems; 
                    const baseAngle = offset * angleSpacing;

                    const radians = (baseAngle * Math.PI) / 180;
                    const xPos = Math.sin(radians) * radius;
                    const zPos = Math.cos(radians) * radius - radius; 

                    return (
                      <HomeRingItem
                        key={item.id}
                        item={item}
                        offset={offset}
                        isCenter={isCenter}
                        baseAngle={baseAngle}
                        xPos={xPos}
                        zPos={zPos}
                        hasLoaded={hasLoaded}
                        dynamicBoxShadow={getProjectCardShadow(item, isCenter)}
                        onClick={() => {
                          if (!hasLoaded) return;
                          if (!isCenter) {
                            setActiveIndex(index);
                          } else {
                            if (item.type === 'name') {
                              setView('about');
                            } else { 
                              setActiveProject(item); 
                              setView('project-detail'); 
                              window.scrollTo(0, 0);
                            }
                          }
                        }}
                      />
                    );
                  })}
                </motion.div>
              ) : (
                /* 2D Grid Layout Stage */
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-6 py-6 w-full z-30 max-h-[80vh] justify-items-center items-center overflow-y-auto pointer-events-auto"
                >
                  {gridItems.map((item) => {
                    const isName = item.type === 'name';
                    return (
                      <motion.div
                        key={item.id}
                        whileHover={{ scale: 1.03 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        className="cursor-pointer flex flex-col items-center pointer-events-auto select-none"
                        onClick={() => {
                          if (isName) {
                            setView('about');
                          } else {
                            setActiveProject(item);
                            setView('project-detail');
                            window.scrollTo(0, 0);
                          }
                        }}
                      >
                        {isName ? (
                          <GridNameCard dynamicBoxShadow={dynamicBoxShadow} />
                        ) : (
                          <div className="flex flex-col items-center text-center">
                            <ProjectCardCover 
                              project={item} 
                              isCenter={true} 
                              dynamicShadow={dynamicBoxShadow}
                              gridMode={true}
                            />
                            <h3 className="title-font mt-2 text-xs md:text-sm font-extrabold text-zinc-800 uppercase tracking-wide max-w-[160px] md:max-w-[220px] truncate">
                              {item.title}
                            </h3>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}

              {/* Subtle Hint Between Carousel Ring & Bottom Footer */}
              {effectiveLayoutMode === '3d' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hasLoaded ? 0.65 : 0 }}
                  transition={{ delay: 1.9, duration: 0.6 }}
                  className="absolute top-[79.5%] md:top-[76.5%] inset-x-0 mx-auto -translate-y-1/2 z-30 pointer-events-none select-none text-center px-4 w-full max-w-xs md:max-w-md"
                >
                  <span
                    className="block text-[9.5px] md:text-[11px] font-extrabold uppercase text-zinc-400 leading-snug"
                    style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, letterSpacing: '0.14em' }}
                  >
                    try playing with
                    <br />
                    the stickers :)
                  </span>
                </motion.div>
              )}

              {/* Bottom Carousel Navigation Footer */}
              {effectiveLayoutMode === '3d' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hasLoaded ? 1 : 0 }}
                  transition={{ delay: 1.8 }}
                  className="absolute bottom-10 md:bottom-12 flex flex-col items-center gap-1 md:gap-1.5 z-50 pointer-events-none text-center px-4 max-w-xl"
                >
                  {ringItems[activeIndex]?.type === 'project' && (
                    <div data-cursor-finger="true" data-pill="true" className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2 mb-1 pointer-events-auto">
                      {(ringItems[activeIndex]?.domainTags || [ringItems[activeIndex]?.category]).filter(Boolean).map((tag, idx) => (
                        <div 
                          key={idx}
                          data-cursor-finger="true"
                          data-pill="true"
                          className="flex items-center bg-gradient-to-b from-white/95 via-white/85 to-zinc-100/80 backdrop-blur-md px-2.5 md:px-3.5 py-0.5 md:py-1 rounded-full border border-white/90 shadow-[0_12px_28px_-4px_rgba(0,0,0,0.22),0_4px_12px_rgba(0,0,0,0.12),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,0.06)] select-none transition-transform duration-200 hover:scale-105"
                        >
                          <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.12em] md:tracking-[0.14em] text-zinc-700 leading-none">
                            {formatBottomPillTag(tag)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  <span className="title-font text-[16px] md:text-[20px] font-extrabold uppercase tracking-wide text-zinc-900 leading-none">
                    {ringItems[activeIndex]?.title}
                  </span>
                  {ringItems[activeIndex]?.type === 'project' && (
                    <span className="text-zinc-500 text-[11px] md:text-xs font-bold leading-relaxed max-w-[290px] sm:max-w-md tracking-normal mt-0.5 md:mt-1">
                      {ringItems[activeIndex]?.description}
                    </span>
                  )}
                  <div className="flex gap-2 mt-2">
                    {ringItems.map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-zinc-800 scale-125' : 'bg-zinc-200'}`} 
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Direct Project Scroll Page with Seamless 4-Image Stack */}
          {view === 'project-detail' && (
            <motion.div 
              key="project-detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen w-full max-w-5xl mx-auto px-2 sm:px-4 md:px-6 pt-24 md:pt-32 pb-32 md:pb-48 relative z-10 overflow-x-clip"
            >
              {/* Back Button */}
              <button 
                onClick={() => { setView('home'); window.scrollTo(0, 0); }}
                className="flex items-center gap-3 md:gap-4 px-2 md:px-0 text-xs font-black uppercase tracking-widest mb-8 md:mb-10 opacity-60 hover:opacity-100 transition-opacity group pointer-events-auto"
              >
                <Icon name="arrow_back" size={24} className="group-hover:-translate-x-1 transition-transform" /> Back to Carousel
              </button>
              
              {/* Project Heading Row: Title on Left, Double-Sized Bare Icon on Right Aligned with Scroll Edge */}
              <div className="flex items-center justify-between gap-4 md:gap-6 px-2 md:px-0 mb-8 md:mb-12 w-full">
                <div className="max-w-2xl min-w-0">
                  <h2 className="text-2xl sm:text-4xl md:text-6xl font-black tracking-normal uppercase text-zinc-900 mb-2 md:mb-3 leading-none break-words">
                    {activeProject?.title}
                  </h2>
                  <p className="text-zinc-500 max-w-xl leading-relaxed text-xs sm:text-sm md:text-base font-bold tracking-normal">
                    {activeProject?.description}
                  </p>
                </div>
                
                {/* 2x Sized Bare Icon (size=80 desktop, 44 mobile, no container/bg, directly on page background) */}
                <div 
                  className="shrink-0 flex items-center justify-center text-zinc-900 select-none"
                  title={activeProject?.title}
                >
                  <Icon name={activeProject?.icon || 'work'} size={isMobile ? 44 : 80} />
                </div>
              </div>

              {/* Sticky Section Quick Jump Buttons (Solid Pure White Capsule, Zero Translucent Bleed on Scroll) */}
              {((activeProject?.scrollImages || defaultScrollImages).filter(item => item.title && !item.hideNavButton).length > 0) && (
                <div 
                  data-cursor-finger="true" 
                  data-pill="true" 
                  style={{ backgroundColor: '#ffffff' }}
                  className="sticky top-4 md:top-6 z-40 flex items-center gap-0.5 md:gap-1 bg-white p-1 md:p-1.5 rounded-full border border-zinc-200/90 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.22),0_4px_12px_rgba(0,0,0,0.08),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,0.04)] mb-6 md:mb-12 w-fit max-w-full overflow-x-auto mx-auto select-none pointer-events-auto"
                >
                  {(activeProject?.scrollImages || defaultScrollImages)
                    .filter(item => item.title && !item.hideNavButton)
                    .map((item) => {
                      const isActive = (activeScrollSection || (activeProject?.scrollImages || defaultScrollImages).find(s => s.title && !s.hideNavButton)?.id) === item.id;
                      return (
                        <button 
                          key={item.id}
                          data-cursor-finger="true"
                          data-pill="true"
                          onClick={() => {
                            setActiveScrollSection(item.id);
                            scrollToSection(item.id);
                          }} 
                          style={isActive ? { backgroundColor: '#18181b', color: '#ffffff' } : { backgroundColor: 'transparent' }}
                          className={`relative px-2.5 py-1.5 sm:px-3 md:px-4 md:py-2 rounded-full text-[9.5px] sm:text-[10.5px] md:text-xs font-black uppercase tracking-tight md:tracking-wider whitespace-nowrap transition-all duration-200 active:scale-95 ${
                            isActive
                              ? 'bg-zinc-900 text-white shadow-[0_4px_14px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.35),inset_0_-1px_2px_rgba(0,0,0,0.6)] border border-zinc-700/50'
                              : 'text-zinc-500 hover:text-zinc-900 border border-transparent'
                          }`}
                        >
                          <span className="relative z-10 select-none">{item.title}</span>
                        </button>
                      );
                    })}
                </div>
              )}

              {/* Seamless Continuous Scroll Stack (Centered, Minimal Border & Wider Viewport Fill on Mobile) */}
              <div className="w-full mx-auto rounded-xl md:rounded-3xl overflow-hidden border border-zinc-200/80 shadow-xl flex flex-col bg-zinc-950">
                {(activeProject?.scrollImages || defaultScrollImages).map((item, idx) => {
                  const isVideo = item.type === 'video' || item.isVideo || (typeof item.url === 'string' && item.url.match(/\.(mp4|webm|mov|ogg)(\?.*)?$/i));
                  return (
                    <div 
                      key={item.id} 
                      id={item.id} 
                      className={`scroll-mt-24 w-full relative group ${item.isGraphicAsset && !item.url.includes('capital-circuit') ? 'py-16 md:py-24 px-8 bg-zinc-900 flex items-center justify-center border-y border-zinc-800' : ''}`}
                    >
                      {isVideo ? (
                        <video 
                          src={item.url} 
                          poster={item.poster}
                          autoPlay 
                          loop 
                          muted 
                          playsInline 
                          preload="auto"
                          className="w-full h-auto block select-none pointer-events-none"
                        >
                          <source src={item.url} type="video/mp4" />
                          <source src={item.url} type="video/quicktime" />
                        </video>
                      ) : (
                        <img 
                          src={item.url} 
                          alt={item.title} 
                          className={item.isGraphicAsset && !item.url.includes('capital-circuit') ? "max-h-[460px] w-auto mx-auto object-contain select-none filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]" : "w-full h-auto block select-none pointer-events-none"}
                          loading={idx === 0 ? "eager" : "lazy"}
                        />
                      )}
                      {item.embed && (
                        <div className="w-full block bg-zinc-950 pointer-events-auto">
                          {item.embed}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Return Button */}
              <div className="pt-16 text-center">
                <button 
                  data-cursor-finger="true"
                  data-pill="true"
                  onClick={() => { setView('home'); window.scrollTo(0, 0); }}
                  className="px-8 py-4 bg-zinc-900 text-white hover:bg-zinc-800 rounded-full text-xs font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl inline-flex items-center gap-3"
                >
                  <Icon name="arrow_back" size={20} className="text-white" /> Return to Home Carousel
                </button>
              </div>
            </motion.div>
          )}

          {view === 'about' && (
            <AboutSection onBack={() => { setView('home'); window.scrollTo(0, 0); }} />
          )}

          {view === 'other-works' && (
            <motion.div
              key="other-works"
              ref={canvasBoundsRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="fixed inset-0 z-30 overflow-hidden pointer-events-auto flex items-center justify-center bg-transparent"
            >
              <motion.div
                drag={!selectedOtherWork}
                dragConstraints={canvasBoundsRef}
                dragElastic={0.15}
                dragMomentum={true}
                className="w-[3000px] h-[3000px] shrink-0 relative cursor-grab active:cursor-grabbing"
              >
                {otherWorksData.map((work) => (
                   <motion.div
                      key={work.id}
                      data-clickable="true"
                      className="cursor-pointer absolute rounded-xl overflow-hidden shadow-xl bg-zinc-100 border border-black/[0.06] flex items-center justify-center"
                      style={{
                        left: work.x,
                        top: work.y,
                        width: work.width,
                        height: work.height,
                        x: '-50%',
                        y: '-50%'
                      }}
                      whileHover={{ scale: 1.06, zIndex: 40 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      onPointerDown={(e) => {
                        otherWorkPointerStartRef.current = { x: e.clientX, y: e.clientY };
                      }}
                      onClick={(e) => {
                        const start = otherWorkPointerStartRef.current;
                        const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
                        if (moved < 8) {
                          e.stopPropagation();
                          setSelectedOtherWork(work);
                        }
                      }}
                   >
                      <img src={work.image} className="w-full h-full object-cover pointer-events-none select-none" alt={work.title || 'Other Work'} draggable={false} />
                   </motion.div>
                ))}
              </motion.div>

              {!selectedOtherWork && (
                <button
                  data-cursor-finger="true"
                  data-pill="true"
                  onClick={() => { setSelectedOtherWork(null); setView('home'); window.scrollTo(0, 0); }}
                  style={{ backgroundColor: '#ffffff' }}
                  className="fixed bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-50 pointer-events-auto text-zinc-900 font-black tracking-wider text-[11px] md:text-xs uppercase bg-white px-6 py-3 rounded-full shadow-[0_16px_36px_-6px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.08),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,0.04)] border border-zinc-200/90 hover:scale-105 active:scale-95 transition-transform inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <Icon name="arrow_back" size={16} className="text-zinc-900" />
                  <span>Go back</span>
                </button>
              )}

              {/* Expanded Artwork Overlay (Click outside artwork to return to Other Works view) */}
              <AnimatePresence>
                {selectedOtherWork && (
                  <motion.div
                    key="other-works-lightbox"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onClick={() => setSelectedOtherWork(null)}
                    className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-6 md:p-12 pointer-events-auto"
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.92, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      onClick={(e) => e.stopPropagation()}
                      className="relative max-w-[90vw] max-h-[85vh] rounded-2xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.65)] bg-zinc-950/30 border border-white/15"
                    >
                      <img
                        src={selectedOtherWork.image}
                        alt={selectedOtherWork.title || 'Expanded Artwork'}
                        className="max-w-[90vw] max-h-[85vh] w-auto h-auto object-contain block select-none pointer-events-none"
                        draggable={false}
                      />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Toggle Mode Button (Desktop Only — Hidden on Mobile) */}
      {view === 'home' && !isMobile && (
        <div className="fixed bottom-4 right-4 md:bottom-12 md:right-12 z-50 pointer-events-auto scale-[0.7] origin-bottom-right">
          <button
            data-cursor-finger="true"
            data-pill="true"
            onClick={() => setLayoutMode(prev => prev === '3d' ? '2d' : '3d')}
            className="px-6 py-3 bg-zinc-900 text-white hover:bg-zinc-850 rounded-full flex items-center gap-3 shadow-2xl transition-all border border-zinc-800 hover:scale-105 active:scale-95 animate-fade-in"
          >
            <Icon 
              name={layoutMode === '3d' ? 'grid_view' : '3d_rotation'} 
              size={20} 
              className="text-white" 
            />
            <span className="text-[12px] font-black uppercase tracking-wider">
              {layoutMode === '3d' ? 'Grid View' : '3D Stage'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

// --- Home Ring Item Component ---
const HomeRingItem = ({
  item,
  offset,
  isCenter,
  baseAngle,
  xPos,
  zPos,
  hasLoaded,
  dynamicBoxShadow,
  onClick
}) => {
  return (
    <motion.div
      initial={false}
      animate={{
        x: !hasLoaded ? offset * 180 : xPos,
        z: !hasLoaded ? -100 : zPos,
        rotateY: !hasLoaded ? 0 : baseAngle,
        scale: !hasLoaded ? 0.45 : (isCenter ? 1 : 0.82),
        filter: isCenter ? 'blur(0px)' : 'blur(0.5px)'
      }}
      style={{
        rotateY: baseAngle, 
        rotateX: 0,
        transformStyle: 'preserve-3d',
        zIndex: isCenter ? 50 : 25 - Math.abs(offset) 
      }}
      transition={{ 
        type: 'spring', 
        stiffness: hasLoaded ? 140 : 60, 
        damping: hasLoaded ? 22 : 20,
      }}
      className="absolute cursor-pointer pointer-events-auto"
      onClick={onClick}
    >
      {item.type === 'name' ? (
        <HomeRingNameCard isCenter={isCenter} dynamicBoxShadow={dynamicBoxShadow} />
      ) : (
        <ProjectCardCover 
          project={item} 
          isCenter={isCenter} 
          dynamicShadow={dynamicBoxShadow}
        />
      )}
    </motion.div>
  );
};

// --- Home Ring Name Card Component with 3D Holographic Tilt ---
const HomeRingNameCard = ({ isCenter, dynamicBoxShadow }) => {
  const { ref, tilt } = useHoloTilt(isCenter, false);

  return (
    <motion.div 
      ref={ref}
      animate={{
        rotateX: isCenter ? tilt.x : 0,
        rotateY: isCenter ? tilt.y : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 24,
        mass: 0.4
      }}
      className="relative z-10 w-[228px] h-[171px] md:w-[380px] md:h-[285px] aspect-[4/3] bg-white rounded-2xl md:rounded-3xl flex items-center justify-center p-4 md:p-6 card-depth group overflow-hidden"
      style={{ 
        boxShadow: dynamicBoxShadow, 
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      <img 
        src="/name-card-bg.png" 
        alt="Name Card Background" 
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none" 
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      {/* Dynamic Holographic Foil & Shiny Highlight Overlay */}
      <HoloHighlightOverlay tilt={tilt} active={isCenter} />

      <Icon name="north_east" size={48} className="absolute top-6 right-6 text-zinc-400 group-hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-10" />
      <motion.div
        animate={{ opacity: isCenter ? 0 : 0.45 }}
        className="absolute inset-0 bg-white pointer-events-none rounded-2xl md:rounded-3xl"
        style={{ transform: 'translateZ(61px)' }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

// --- 2D Grid Mode Name Card with 3D Holographic Tilt ---
const GridNameCard = ({ dynamicBoxShadow }) => {
  const { ref, tilt } = useHoloTilt(true, true);

  return (
    <motion.div 
      ref={ref}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 24,
        mass: 0.4
      }}
      className="relative w-[160px] h-[120px] md:w-[220px] md:h-[165px] aspect-[4/3] bg-white rounded-2xl flex items-center justify-center p-4 card-depth group overflow-hidden"
      style={{ 
        boxShadow: dynamicBoxShadow, 
        transformStyle: 'preserve-3d', 
        perspective: '1000px' 
      }}
    >
      <img 
        src="/name-card-bg.png" 
        alt="Name Card Background" 
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none" 
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      {/* Dynamic Holographic Foil & Shiny Highlight Overlay */}
      <HoloHighlightOverlay tilt={tilt} active={true} />

      <Icon name="north_east" size={24} className="absolute top-3 right-3 text-zinc-400 group-hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-10" />
    </motion.div>
  );
};

// --- Project Card Cover Component with 3D Holographic Tilt ---
const ProjectCardCover = ({ project, isCenter, dynamicShadow, gridMode = false }) => {
  const shadowValue = isCenter ? dynamicShadow : secondaryBoxShadow;
  const { ref, tilt } = useHoloTilt(isCenter || gridMode, gridMode);

  return (
    <motion.div 
      ref={ref}
      animate={{
        rotateX: (isCenter || gridMode) ? tilt.x : 0,
        rotateY: (isCenter || gridMode) ? tilt.y : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 24,
        mass: 0.4
      }}
      className={`card-container ${gridMode ? 'grid-size' : ''} group rounded-2xl md:rounded-3xl overflow-hidden border border-black/[0.06] bg-zinc-100 relative`}
      style={{
        boxShadow: shadowValue,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15 opacity-60 group-hover:opacity-30 transition-opacity duration-300" />

      {/* Dynamic Holographic Foil & Shiny Highlight Overlay */}
      <HoloHighlightOverlay tilt={tilt} active={isCenter || gridMode} />

      {/* Bare, larger white arrow on top right (visible only on hover) */}
      <div 
        className="absolute top-4 right-4 md:top-6 md:right-6 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 pointer-events-none"
        style={{ transform: 'translateZ(40px)' }}
      >
        <Icon 
          name="north_east" 
          size={gridMode ? 24 : 48} 
          className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]" 
        />
      </div>

      <motion.div
        animate={{ opacity: isCenter ? 0 : 0.45 }}
        className="absolute inset-0 bg-white pointer-events-none rounded-2xl md:rounded-3xl transition-opacity z-20"
        style={{ transform: 'translateZ(55px)' }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

// --- About Me Section Data & Editorial Component ---
const ABOUT_DOMAINS = [
  'Service & Systems Design',
  'UI/UX & Interaction Design',
  'Visual Identity & Packaging',
  '3D Game Design & Economies',
  'Interactive Media & Visuals',
  'Editorial & Illustration',
];

const ABOUT_TOOLS = [
  { name: 'Figma', IconComp: Figma },
  { name: 'Illustrator', IconComp: PenTool },
  { name: 'Photoshop', IconComp: ImageIcon },
  { name: 'After Effects', IconComp: Film },
  { name: 'Blender', IconComp: Box },
  { name: 'Godot', IconComp: Gamepad2 },
  { name: 'TouchDesigner', IconComp: Sparkles },
  { name: 'React', IconComp: Code2 },
  { name: 'Tailwind CSS', IconComp: Palette },
  { name: 'GitHub', IconComp: Github },
  { name: 'Terminal', IconComp: Terminal },
  { name: 'AI & Prototyping', IconComp: Cpu },
];

const ABOUT_PROFILE_IMAGE = null; // Place image in public/about/profile.png and set to '/about/profile.png'

const AboutSection = ({ onBack }) => {
  return (
    <motion.div
      key="about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen w-full max-w-2xl mx-auto px-6 pt-24 md:pt-28 pb-32 relative z-10"
    >
      {/* Top Back Navigation */}
      <button
        onClick={onBack}
        className="flex items-center gap-3 text-xs font-black uppercase tracking-widest mb-8 md:mb-10 opacity-60 hover:opacity-100 transition-opacity group pointer-events-auto"
      >
        <Icon name="arrow_back" size={22} className="group-hover:-translate-x-1 transition-transform" /> Back to Carousel
      </button>

      {/* Hero: Top Photo / Illustration Slot + Centered Intro */}
      <div className="min-h-[62vh] flex flex-col items-center justify-center text-center py-8">
        {/* Reserved Photo / Illustration Container */}
        <div className="relative mb-8 flex items-center justify-center">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border border-zinc-200 bg-zinc-50/90 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.12)] flex items-center justify-center relative">
            {ABOUT_PROFILE_IMAGE ? (
              <img
                src={ABOUT_PROFILE_IMAGE}
                alt="Vansh Laddha"
                className="w-full h-full object-cover select-none"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-zinc-300/80 rounded-full text-zinc-400">
                <Icon name="face" size={32} className="text-zinc-300" />
              </div>
            )}
          </div>

          {/* Speech Bubble Pill */}
          <div className="hidden sm:flex items-center bg-white px-4 py-2 rounded-2xl rounded-bl-sm border border-zinc-200/90 shadow-[0_10px_25px_-6px_rgba(0,0,0,0.1)] ml-4 -mt-10 select-none">
            <span className="about-prose text-xs font-semibold text-zinc-700 whitespace-nowrap">
              IDC, IIT Bombay
            </span>
          </div>
        </div>

        <h2 className="title-font text-4xl sm:text-5xl md:text-[52px] font-extrabold text-zinc-900 mb-7 leading-tight">
          Hi, I&apos;m Vansh.
        </h2>

        <p className="about-prose text-left text-[17px] sm:text-[19px] md:text-[21px] leading-[1.6] text-zinc-800 max-w-xl mx-auto">
          I&apos;m a multidisciplinary designer at IDC School of Design, IIT Bombay. I love crafting digital products, visual systems, and interactive experiences with strong personality in how they look, move, and respond — bridging UI/UX, service design, brand packaging, 3D games, and real-time visuals.
        </p>
      </div>

      {/* On-Scroll Section 1: Domains I Work In */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="border-t border-zinc-200/90 pt-9 mt-12 md:mt-16"
      >
        <h3 className="title-font text-xs md:text-sm font-extrabold uppercase tracking-wider text-zinc-500 mb-6">
          Domains I work in
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3.5">
          {ABOUT_DOMAINS.map((domain) => (
            <div key={domain} className="flex items-center gap-3 text-zinc-900">
              <span className="text-red-500 font-bold text-base leading-none select-none">→</span>
              <span className="about-prose text-[15px] md:text-base font-semibold text-zinc-800">
                {domain}
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* On-Scroll Section 2: Tools I Use with Icons */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="border-t border-zinc-200/90 pt-9 mt-12 md:mt-14"
      >
        <h3 className="title-font text-xs md:text-sm font-extrabold uppercase tracking-wider text-zinc-500 mb-6">
          Tools I use
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-5">
          {ABOUT_TOOLS.map(({ name, IconComp }) => (
            <div
              key={name}
              className="flex items-center gap-2.5 text-zinc-800 group"
            >
              <div className="w-8 h-8 rounded-lg bg-zinc-100/90 border border-zinc-200/80 flex items-center justify-center shrink-0 text-zinc-900 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                <IconComp size={16} strokeWidth={2.2} />
              </div>
              <span className="about-prose text-sm md:text-[15px] font-semibold text-zinc-800 truncate">
                {name}
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Bottom Go Back Pill */}
      <div className="pt-16 text-center">
        <button
          data-cursor-finger="true"
          data-pill="true"
          onClick={onBack}
          style={{ backgroundColor: '#ffffff' }}
          className="text-zinc-900 font-black tracking-wider text-[11px] md:text-xs uppercase bg-white px-6 py-3 rounded-full shadow-[0_16px_36px_-6px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.08),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,0.04)] border border-zinc-200/90 hover:scale-105 active:scale-95 transition-transform inline-flex items-center gap-2"
        >
          <Icon name="arrow_back" size={16} className="text-zinc-900" />
          <span>Go back</span>
        </button>
      </div>
    </motion.div>
  );
};

// --- Dedicated Mobile Preview Shell (/mobile or ?mobile) ---
const MOBILE_PRESETS = [
  { id: 'iphone14', label: '390 × 844', width: 390, height: 844 },
  { id: 'iphonese', label: '375 × 667', width: 375, height: 667 },
];

const MobilePreviewShell = () => {
  const [preset, setPreset] = useState(MOBILE_PRESETS[0]);
  const [reloadKey, setReloadKey] = useState(0);
  const [fitScale, setFitScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const availH = window.innerHeight - 104;
      const availW = window.innerWidth - 48;
      const s = Math.min(1, availH / (preset.height + 24), availW / (preset.width + 24));
      setFitScale(Math.max(0.45, s));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [preset]);

  return (
    <div className="min-h-screen w-full bg-zinc-100 flex flex-col items-center justify-center p-4 select-none overflow-hidden font-sans">
      <div className="mb-3 flex flex-wrap items-center gap-2 bg-white px-4 py-2 rounded-full border border-zinc-200 shadow-sm text-xs font-bold text-zinc-700">
        <span className="text-zinc-900 uppercase tracking-wider">Mobile View</span>
        <span className="text-zinc-300">|</span>
        {MOBILE_PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => setPreset(p)}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              preset.id === p.id
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-500 hover:text-zinc-900'
            }`}
          >
            {p.label}
          </button>
        ))}
        <span className="text-zinc-300">|</span>
        <button
          onClick={() => setReloadKey((k) => k + 1)}
          className="px-2.5 py-1 rounded-full text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
        >
          Reload
        </button>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1 rounded-full text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
        >
          Open Desktop ↗
        </a>
      </div>

      <div
        style={{
          width: (preset.width + 24) * fitScale,
          height: (preset.height + 24) * fitScale,
        }}
        className="relative shrink-0"
      >
        <div
          style={{
            width: preset.width + 24,
            height: preset.height + 24,
            transform: `scale(${fitScale})`,
            transformOrigin: 'top left',
          }}
          className="rounded-[46px] bg-zinc-900 p-3 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.45)] border-[3px] border-zinc-800"
        >
          <div
            style={{ width: preset.width, height: preset.height }}
            className="rounded-[34px] overflow-hidden bg-white relative"
          >
            <iframe
              key={`${preset.id}-${reloadKey}`}
              src={`/?embed=mobile&t=${reloadKey}`}
              title="Mobile Portfolio Preview"
              style={{ width: preset.width, height: preset.height }}
              className="border-0 block"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const isMobileShell = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === 'mobile') return false;
    return window.location.pathname === '/mobile' || params.has('mobile');
  }, []);

  return isMobileShell ? <MobilePreviewShell /> : <PortfolioApp />;
};

export default App;
