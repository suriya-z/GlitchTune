import Btn from '../components/Btn';
import SEOHead from '../components/SEOHead';
import SolutionCard from '../components/SolutionCard';
import { industryLinks, useCaseLinks } from '../data/solutionLinks';

const title = 'AI receptionist by industry and call type';
const description =
  'An AI receptionist set up for your trade or your kind of call. Each page shows the calls the agent takes, one sample call and what it leaves in your systems.';

/** Every solution on one page: by industry, then by kind of call. */
export default function Solutions({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <main id="main" className="s" tabIndex={-1}>
      <SEOHead simpleBreadcrumb title={`${title} | Glitchtune`} description={description} canonical="https://glitchtune.com/solutions" ogTitle={title} ogDescription={description}
        page={{
          '@type': 'CollectionPage',
          hasPart: [...industryLinks, ...useCaseLinks].map(({ path }) => ({ '@id': 'https://glitchtune.com' + path + '#webpage' })),
        }}
      />

      <section className="sol-index" data-theme="night" aria-labelledby="sol-index-h">
        <div className="w">
          <div className="sol-index__head g">
            <h1 className="sol-hero__title" id="sol-index-h" data-tune data-intro>
              {title}
            </h1>
            <div>
              <p className="lead">
                Pick your industry or the kind of call. Each page shows the calls the agent takes, one call from start
                to finish and what it leaves in your systems.
              </p>
              <Btn label="Get a free test agent" onClick={onCtaClick} />
            </div>
          </div>
          <h2 className="sol-index__label data" id="by-industry">
            By industry
          </h2>
          <ul className="sol-grid" aria-labelledby="by-industry">
            {industryLinks.map((item) => (
              <SolutionCard key={item.path} item={item} />
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sol-index sol-index--calls" data-theme="paper" aria-labelledby="by-call">
        <div className="w">
          <h2 className="sol-index__label data" id="by-call">
            By use case
          </h2>
          <ul className="sol-grid sol-grid--3">
            {useCaseLinks.map((item) => (
              <SolutionCard key={item.path} item={item} />
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
