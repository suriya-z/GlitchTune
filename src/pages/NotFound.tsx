import { useEffect } from 'react';
import Btn from '../components/Btn';

/** No signal: the one page where the line never tunes in. */
export default function NotFound() {
  useEffect(() => {
    document.title = 'Number not in service | Glitchtune';
    const robots = document.querySelector('meta[name="robots"]');
    const was = robots?.getAttribute('content');
    robots?.setAttribute('content', 'noindex');
    return () => {
      document.title = 'AI Voice Systems for Inbound & Outbound Customer Calls | Glitchtune';
      if (robots && was) robots.setAttribute('content', was);
    };
  }, []);

  return (
    <main id="main" className="s lost" data-theme="night" tabIndex={-1}>
      <h1 className="w">
        The number you dialed <b>is not in service</b>
      </h1>
      <canvas className="signal lost__line" data-signal="lost" data-fixed="0" aria-hidden="true" />
      <div className="lost__foot w g">
        <p className="lead">This page does not exist. Check the address, or go back to a line that answers.</p>
        <div>
          <Btn href="/" label="Back to the home page" />
          <Btn href="/faq" label="Read the FAQ" variant="ghost" arrow={false} />
        </div>
      </div>
    </main>
  );
}
