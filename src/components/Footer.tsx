import { memo } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUp, Mail, Phone } from 'lucide-react';
import { compareLinks, serviceLinks } from '../data/navLinks';
import { track } from '../lib/analytics';

type Stop = { href: string; label: string; here?: boolean };

/**
 * One compact screen, and still: who to reach on the left, three short columns of pages on the
 * right, the name set large under them.
 */
function Footer() {
  // /pricing/ is served the /pricing page: compare without the trailing slash, as the prerendered HTML does
  const pathname = useLocation().pathname.replace(/(.)\/+$/, '$1');
  const page = (s: { path: string; label: string }): Stop => ({ href: s.path, label: s.label, here: pathname === s.path });

  const groups: { name: string; stops: Stop[] }[] = [
    { name: 'Services', stops: serviceLinks.map(page) },
    { name: 'Cost and comparisons', stops: compareLinks.map(page) },
    {
      name: 'Company',
      stops: [
        { path: '/solutions', label: 'Solutions' },
        { path: '/pricing', label: 'Pricing' },
        { path: '/how-it-works', label: 'How setup works' },
        { path: '/tools/missed-call-calculator', label: 'Missed call calculator' },
        { path: '/faq', label: 'FAQ' },
        { path: '/blog', label: 'Blog' },
        { path: '/about', label: 'About' },
        { path: '/security', label: 'Security' },
      ].map(page),
    },
  ];

  return (
    <footer className="foot s" id="contact" data-theme="night">
      <div className="foot__top w">
        <div className="foot__lead">
          <h2 className="foot__head">Let&rsquo;s automate your voice.</h2>
          <p className="foot__pitch">
            An AI receptionist service that answers your calls, books appointments and follows up on leads, around the clock.
          </p>
          <ul className="foot__reach">
            <li>
              <a href="tel:+12059641201" onClick={() => track('click_to_call', { place: 'footer' })}>
                <Phone aria-hidden="true" />
                +1 (205) 964-1201
              </a>
            </li>
            <li>
              <a href="mailto:303suriya@gmail.com">
                <Mail aria-hidden="true" />
                303suriya@gmail.com
              </a>
            </li>
          </ul>
          <a className="foot__cta" href="/free-test-agent">
            Get a free test agent
            <ArrowRight aria-hidden="true" />
          </a>
        </div>

        <nav className="foot__index" aria-label="Site">
          {groups.map((group) => (
            <div className="foot__group" key={group.name}>
              <h3 className="foot__group-name">{group.name}</h3>
              <ul>
                {group.stops.map((stop) => (
                  <li key={stop.href}>
                    <a className={`foot__lk${stop.here ? ' is-here' : ''}`} href={stop.href} aria-current={stop.here ? 'page' : undefined}>
                      {stop.label}
                    </a>
                  </li>
                ))}
              </ul>
              {group.name === 'Company' && (
                <a className="foot__demo" href="/demo">
                  <Phone aria-hidden="true" />
                  Hear the agent
                </a>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="foot__sign w">
        <p className="foot__name" aria-hidden="true">
          Glitchtune
        </p>
        <div className="foot__legal">
          <p>
            <span>&copy; 2026 Glitchtune. All rights reserved.</span>
            <span>Product names and logos are trademarks of their owners.</span>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </p>
          <a className="foot__up" href="#top" aria-label="Back to the top">
            <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
