import Voiceprint from './Voiceprint';
import type { SolutionLink } from '../data/solutionLinks';

/** One solution in a grid: its voiceprint, its name and the line that says what the agent does there. */
export default function SolutionCard({ item }: { item: SolutionLink }) {
  return (
    <li>
      <a className="sol-card" href={item.path}>
        <span className="sol-card__top">
          <span className="data">{item.kind === 'industry' ? 'Industry' : 'Use case'}</span>
          <Voiceprint name={item.slug} small />
        </span>
        <span className="sol-card__name">{item.name}</span>
        <span className="sol-card__line">{item.line}</span>
      </a>
    </li>
  );
}
