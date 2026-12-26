type Common = { label: string; variant?: 'solid' | 'ghost'; small?: boolean; arrow?: boolean };
type Props = Common & ({ href: string; onClick?: () => void } | { href?: undefined; onClick: () => void });

/** The one button: the fill sweeps across and the label widens into tune. A link when it has an href. */
export default function Btn({ label, variant = 'solid', small, arrow = true, href, onClick }: Props) {
  const className = `btn${variant === 'ghost' ? ' btn--ghost' : ''}${small ? ' btn--s' : ''}`;
  const inner = (
    <>
      <span className="btn__label" data-label={label}>
        <span>{label}</span>
      </span>
      {arrow && (
        <svg className="btn__arrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )}
    </>
  );
  return href !== undefined ? (
    <a className={className} href={href} onClick={onClick}>
      {inner}
    </a>
  ) : (
    <button className={className} type="button" onClick={onClick}>
      {inner}
    </button>
  );
}
