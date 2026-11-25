import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../lib/motion';

export default function RouteCut() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [cutKey, setCutKey] = useState<string | null>(null);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (prefersReducedMotion()) return;
    setCutKey(pathname);
    const t = window.setTimeout(() => setCutKey(null), 650);
    return () => window.clearTimeout(t);
  }, [pathname]);

  if (!cutKey) return null;
  return (
    <div key={cutKey} className="gt-route-slices" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => <span key={i} style={{ animationDelay: `${i * 30}ms` }} />)}
    </div>
  );
}
