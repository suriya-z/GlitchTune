// React Router adapter: wires the engine's four hooks to the router.
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { boot, cleanup, enter, isBooted, leave, scrollToTarget } from './index';
import { setupMotion } from '../motion/site';

declare global {
  interface Window {
    __PRERENDER__?: boolean;
  }
}

let busy = false;
let pending: { transition: boolean; hash: string } | null = null;
let lastKey = '';

/** Rendered once, inside the router: turns internal link clicks into covered page changes. */
export function Engine() {
  const navigate = useNavigate();

  useEffect(() => {
    if (window.__PRERENDER__) return;
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a');
      // data-own-click: a link whose click the page handles itself (the nav button that opens the request form)
      if (!a || !a.href || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-own-click')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // a file, not a page
      e.preventDefault();
      if (url.pathname === window.location.pathname) {
        // same page: travel to the section
        const top = !url.hash || url.hash === '#top';
        scrollToTarget(top ? 0 : url.hash);
        history.replaceState(history.state, '', top ? url.pathname : url.hash);
        if (!top) document.querySelector<HTMLElement>(url.hash)?.focus({ preventScroll: true });
        return;
      }
      if (busy) return;
      busy = true;
      document.querySelector<HTMLDialogElement>('dialog[open]')?.close();
      await leave();
      cleanup();
      pending = { transition: true, hash: url.hash };
      navigate(url.pathname + url.search + url.hash);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);

  return null;
}

/** Rendered inside every route, after its content: tells the engine the page is in the DOM. */
export function PageReady() {
  const { key, pathname } = useLocation();

  useEffect(() => {
    if (window.__PRERENDER__) return;
    if (lastKey === key + pathname) return; // StrictMode runs effects twice
    lastKey = key + pathname;
    if (!isBooted()) {
      boot(setupMotion);
      return;
    }
    const p = pending;
    pending = null;
    enter({ transition: !!p?.transition, hash: p?.hash ?? window.location.hash }).then(() => {
      busy = false;
      // a custom router does not announce the change: move focus to the page
      if (p) document.getElementById('main')?.focus({ preventScroll: true });
    });
  }, [key, pathname]);

  return null;
}
