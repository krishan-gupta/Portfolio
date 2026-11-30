import { createContext, useContext } from 'react';

export const RouterContext = createContext(null);

export function useRoute() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRoute must be used within a RouterProvider');
  }
  return context;
}

// Simple route pattern matcher supporting /path/:param
export function matchRoute(pattern, currentPath) {
  if (pattern === currentPath) return { matched: true, params: {} };
  if (pattern === '*') return { matched: true, params: {} };

  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = currentPath.split('/').filter(Boolean);

  if (patternParts.length !== pathParts.length) return { matched: false, params: {} };

  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    const patternPart = patternParts[i];
    const pathPart = pathParts[i];

    if (patternPart.startsWith(':')) {
      const paramName = patternPart.slice(1);
      params[paramName] = decodeURIComponent(pathPart);
    } else if (patternPart !== pathPart) {
      return { matched: false, params: {} };
    }
  }

  return { matched: true, params };
}
