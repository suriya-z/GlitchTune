import { memo } from 'react';
import { useLocation } from 'react-router-dom';
import Btn from './Btn';
import { resourceLinks, serviceLinks, stations } from './SiteNav';

/**
 * The last screen of every page, in tune. The links hang from a dial like stations, and the name
 * is set as wide as the page with the signal running inside its letters. The pointer breaks the
 * name up; it locks again when the pointer leaves.
 */
function Footer() {
  const { pathname } = useLocation();
  const home = pathname === '/' || pathname === '/index.html';
  const at = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <footer className="foot s" id="contact" data-theme="amber">
      <div className="foot__cta w g">
        <h2 className="h-xl" data-tune>
          Put an agent on your phone line
        </h2>
        <div>
          <p>A free 30-minute introduction call. No contracts.</p>
          <Btn href={at('booking')} label="Book an intro call" />
        </div>
      </div>

      <div className="foot__dial w" aria-hidden="true">
        <div className="dial" />
      </div>
      <div className="foot__cols w">
        <nav className="foot__col" aria-label="Home page">
          <h3>Home page</h3>
          <ul>
            {stations.map((s) => (
              <li key={s.id}>
                <a href={at(s.id)}>{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="foot__col" aria-label="Services">
          <h3>Services</h3>
          <ul>
            {serviceLinks.map((item) => (
              <li key={item.path}>
                <a href={item.path}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="foot__col" aria-label="Resources">
          <h3>Resources</h3>
          <ul>
            <li>
              <a href="/pricing">Pricing</a>
            </li>
            {resourceLinks.map((item) => (
              <li key={item.path}>
                <a href={item.path}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="foot__col">
          <h3>Contact</h3>
          <ul>
            <li>
              <a href="tel:+12059641201">+1 (205) 964-1201</a>
            </li>
            <li>
              <a href="mailto:303suriya@gmail.com">303suriya@gmail.com</a>
            </li>
          </ul>
          <p className="foot__about">Glitchtune builds and runs AI voice agents for inbound and outbound business calls.</p>
        </div>
      </div>

      <div className="foot__mark" aria-hidden="true">
        <span data-tune data-tune-live>
          Glitchtune
        </span>
        <canvas className="signal foot__wave" data-signal="mark" data-fixed="1" data-weight="3" />
      </div>
      <div className="foot__legal w">
        <span>&copy; 2026 Glitchtune</span>
        <span>Product names and logos are trademarks of their owners.</span>
      </div>
    </footer>
  );
}

export default memo(Footer);
