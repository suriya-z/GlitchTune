import { useEffect } from 'react';

const PARTICLE_COUNT = 8;

function createBurst(x: number, y: number) {
  const container = document.createElement('div');
  container.className = 'gt-click-burst';
  container.style.left = `${x}px`;
  container.style.top = `${y}px`;

  const ring = document.createElement('div');
  ring.className = 'gt-burst-ring';
  container.appendChild(ring);

  const dot = document.createElement('div');
  dot.className = 'gt-burst-dot';
  container.appendChild(dot);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = (360 / PARTICLE_COUNT) * i;
    const distance = 20 + Math.random() * 20;
    const tx = Math.cos((angle * Math.PI) / 180) * distance;
    const ty = Math.sin((angle * Math.PI) / 180) * distance;

    const particle = document.createElement('div');
    particle.className = 'gt-burst-particle';
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    particle.style.animationDelay = `${Math.random() * 0.05}s`;
    container.appendChild(particle);
  }

  document.body.appendChild(container);
  setTimeout(() => container.remove(), 700);
}

export default function ClickBurst() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const button = target.closest('button, a[role="button"], .gt-btn-ripple, .gt-btn-glow, .gt-btn-shine');
      if (button) {
        createBurst(e.clientX, e.clientY);
      }
    };

    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return null;
}
