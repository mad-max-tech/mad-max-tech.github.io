import { useCallback, useEffect, useState } from 'react';

export type RouteState =
  | { page: 'home' }
  | { page: 'legal'; slug: string; doc: 'privacy' | 'terms' };

function parseHash(hash: string): RouteState {
  const cleaned = hash.replace(/^#/, '');
  const match = cleaned.match(/^\/apps\/([^/]+)\/(privacy|terms)\/?$/i);
  if (match) {
    return {
      page: 'legal',
      slug: decodeURIComponent(match[1]),
      doc: match[2].toLowerCase() as 'privacy' | 'terms',
    };
  }
  return { page: 'home' };
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextHash: string) => {
    const normalized = nextHash.startsWith('#') ? nextHash : `#${nextHash}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    } else {
      setRoute(parseHash(normalized));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback((sectionId?: string) => {
    const isCurrentlyLegal = parseHash(window.location.hash).page === 'legal';
    if (isCurrentlyLegal) {
      window.location.hash = '#/';
      setRoute({ page: 'home' });
      window.setTimeout(() => {
        if (sectionId) {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate, navigateHomeSection };
}
