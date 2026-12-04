import avatarImg from '../assets/avatar_vansh.png';

const NAV_LINKS = [
  { label: 'Projects',    href: '#' },
  { label: 'About Me',    href: '#' },
  { label: 'Other Works', href: '#' },
];

export default function TopBar() {
  return (
    <header className="topbar" role="banner">
      {/* Left: Circular avatar — hand-inked border style */}
      <a href="#" className="topbar__logo" aria-label="Go to homepage">
        <div className="topbar__avatar" aria-hidden="true">
          <img src={avatarImg} alt="Vansh Laddha avatar" />
        </div>
      </a>

      {/* Right: Navigation in vivid red Space Mono */}
      <nav className="topbar__nav" aria-label="Main navigation">
        {NAV_LINKS.map(link => (
          <a
            key={link.label}
            href={link.href}
            className="topbar__nav-link"
            aria-label={link.label}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
