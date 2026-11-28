// The inner pages, split per route. On a direct visit the route's chunk is loaded before React
// takes over the page, so the prerendered HTML stays on screen instead of an empty wait state.
import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

type Module = { default: ComponentType<{ onCtaClick: () => void }> };
const loaders = new Map<string, () => Promise<Module>>();
const loaded = new Map<string, Module>();

export function page(path: string, load: () => Promise<Module>): LazyExoticComponent<Module['default']> {
  loaders.set(path, load);
  return lazy(() => {
    const hit = loaded.get(path);
    // a module that is already in hand resolves in the same tick: React renders it without suspending
    return hit ? ({ then: (resolve: (m: Module) => void) => resolve(hit) } as unknown as Promise<Module>) : load();
  });
}

/** Load the chunk of the page at `pathname`, if it is one of the split routes. */
export async function preload(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const load = loaders.get(path);
  if (!load) return;
  try {
    loaded.set(path, await load());
  } catch {
    /* the router will load it again and show the error */
  }
}
