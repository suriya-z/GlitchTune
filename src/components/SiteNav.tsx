import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { industryLinks, useCaseLinks } from '../data/solutionLinks';

export const serviceLinks = [
  { path: '/ai-voice-agent-services', label: 'AI voice agents', line: 'Inbound and outbound calls' },
  { path: '/ai-phone-agent', label: 'AI phone agents', line: 'Sales and support lines' },
  { path: '/ai-receptionist', label: 'AI receptionist', line: 'Answers, books and routes' },
  { path: '/ai-call-automation', label: 'AI call automation', line: 'Reminders and follow-ups' },
  { path: '/conversational-ai-services', label: 'Conversational AI', line: 'Custom dialogue design' },
];

export const resourceLinks = [
  { path: '/faq', label: 'FAQ', line: 'Setup, security, pricing' },
  { path: '/blog', label: 'Blog', line: 'Notes on missed calls' },
  { path: '/tools/missed-call-calculator', label: 'Missed call calculator', line: 'What unanswered calls cost' },
  { path: '/compare/ai-voice-agents-vs-call-centers', label: 'Agents vs call centers', line: 'Cost and coverage compared' },
  { path: '/compare/ai-receptionist-vs-answering-service', label: 'AI vs answering service', line: 'What each one handles' },
];

// Solutions is too long for the big station names: it opens as two short lists.
const solutionGroups = [
  { name: 'Industries', links: industryLinks },
  { name: 'Use cases', links: [...useCaseLinks, { path: '/solutions', name: 'All solutions' }] },
];
const bands = [
  { id: 'solutions', label: 'Solutions', groups: solutionGroups },
  { id: 'services', label: 'Services', links: serviceLinks },
  { id: 'resources', label: 'Resources', links: resourceLinks },
] as const;
type BandId = (typeof bands)[number]['id'];

export function Logo({ href }: { href: string }) {
  return (
    <a className="nav__logo" href={href} aria-label="Glitchtune, home">
      {/* The mark: one disc, stepped pixels on the glitch side and a true curve on the tune side. */}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3H8v2H5v3H3v8h2v3h3v2h4A9 9 0 0 0 12 3Z" />
      </svg>
      {/* once the page scrolls, the name folds away behind the mark */}
      <span className="nav__name">
        <span>Glitchtune</span>
      </span>
    </a>
  );
}

/**
 * The tuner. Four stations: Solutions, Services and Resources each open a band under the bar, Pricing
 * is a page. Under the bar, the signal line tunes in as the page is read.
 */
function SiteNav() {
  // /pricing/ is served the /pricing page: compare without the trailing slash, as the prerendered HTML does
  const pathname = useLocation().pathname.replace(/(.)\/+$/, '$1');
  const home = pathname === '/' || pathname === '/index.html';
  const [open, setOpen] = useState<BandId | null>(null);
  const [menu, setMenu] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closing = useRef(0);

  const close = useCallback(() => setOpen(null), []);
  useEffect(() => {
    setOpen(null);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (open) {
        const button = root.current?.querySelector<HTMLButtonElement>(`[aria-controls="band-${open}"]`);
        setOpen(null);
        button?.focus();
        return;
      }
      setMenu(false);
      menuButton.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (root.current?.contains(e.target as Node)) return;
      setOpen(null);
      setMenu(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, menu]);

  // a mouse opens a band by resting on its station and closes it by leaving the bar
  const enter = (id: BandId | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closing.current);
    setOpen(id);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closing.current);
    closing.current = window.setTimeout(close, 180);
  };

  return (
    <header
      className={`nav s${open ? ' is-open' : ''}${menu ? ' is-menu' : ''}`}
      ref={root}
      onPointerLeave={leave}
      onPointerEnter={() => clearTimeout(closing.current)}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="nav__bar w">
        <Logo href={home ? '#top' : '/'} />
        <nav className="nav__links" id="nav-links" aria-label="Main">
          {bands.map((band) => (
            <button
              key={band.id}
              className="nav__link"
              type="button"
              aria-expanded={open === band.id}
              aria-controls={`band-${band.id}`}
              data-label={band.label}
              data-station
              onClick={() => setOpen(open === band.id ? null : band.id)}
              onPointerEnter={enter(band.id)}
            >
              <span>{band.label}</span>
              <i className="nav__caret" aria-hidden="true" />
            </button>
          ))}
          <a
            className="nav__link"
            href="/pricing"
            data-label="Pricing"
            data-station
            aria-current={pathname === '/pricing' ? 'page' : undefined}
            onPointerEnter={enter(null)}
          >
            <span>Pricing</span>
          </a>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--s nav__cta" href={home ? '#booking' : '/#booking'}>
            <span className="btn__label" data-label="Book a Demo">
              <span>Book a Demo</span>
            </span>
          </a>
          <button
            ref={menuButton}
            className="nav__menu"
            type="button"
            aria-expanded={menu}
            aria-controls="nav-links"
            onClick={() => {
              setMenu(!menu);
              setOpen(null);
            }}
          >
            <span className="nav__burger" aria-hidden="true" />
            <span>{menu ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>
      {/* The reader's place: static on the part still to read, a clean amber wave on the part read. */}
      <div className="dial" data-dial aria-hidden="true">
        <span className="dial__layer dial__noise">
          <svg>
            <path data-dial-noise />
          </svg>
        </span>
        <span className="dial__layer dial__read">
          <svg>
            <path data-dial-wave />
          </svg>
        </span>
      </div>
      {bands.map((band) => {
        const shown = open === band.id;
        return (
          <div key={band.id} className={`band${shown ? ' is-shown' : ''}`} id={`band-${band.id}`} data-lenis-prevent {...(shown ? {} : { inert: '' })}>
            {'groups' in band ? (
              <div className="band__groups w">
                {band.groups.map((group) => (
                  <div className="band__group" key={group.name}>
                    <p className="band__title data">{group.name}</p>
                    <ul className="band__mini">
                      {group.links.map((item) => (
                        <li key={item.path}>
                          <a href={item.path} aria-current={pathname === item.path ? 'page' : undefined}>
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="band__list w">
                {band.links.map((item) => (
                  <li key={item.path}>
                    <a href={item.path} aria-current={pathname === item.path ? 'page' : undefined}>
                      <span className="band__name" data-label={item.label}>
                        <span>{item.label}</span>
                      </span>
                      <span className="band__line">{item.line}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </header>
  );
}

export default memo(SiteNav);
