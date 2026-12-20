import type { SolutionLink } from '../data/solutionLinks';

/** One solution in a grid: its photograph, its name and the line that says what the agent does there. */
export default function SolutionCard({ item }: { item: SolutionLink }) {
  return (
    <li>
      <a className="sol-card" href={item.path}>
        <img
          className="sol-card__img"
          src={`/solutions/${item.image ?? item.slug}-card.webp`}
          alt=""
          width={640}
          height={480}
          loading="lazy"
          decoding="async"
        />
        <span className="sol-card__top">
          <span className="data">{item.kind === 'industry' ? 'Industry' : 'Use case'}</span>
        </span>
        <span className="sol-card__name">{item.name}</span>
        <span className="sol-card__line">{item.line}</span>
      </a>
    </li>
  );
}
