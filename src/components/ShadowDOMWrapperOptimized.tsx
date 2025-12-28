import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { MantineProvider } from '@mantine/core';

interface ShadowDOMWrapperProps {
  children: ReactNode;
  stylesheets?: string[];
}

// Preload stylesheets for better performance
const preloadStylesheets = (urls: string[]) => {
  urls.forEach(url => {
    if (url.startsWith('http') || url.startsWith('/') || url.includes('?url')) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = url;
      document.head.appendChild(link);
    }
  });
};

export const ShadowDOMWrapperOptimized = ({ children, stylesheets = [] }: ShadowDOMWrapperProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<Root | null>(null);
  const shadowInitRef = useRef(false);
  const portalContainerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Preload stylesheets early
  useEffect(() => {
    preloadStylesheets(stylesheets);
  }, []); // Only once on mount

  useEffect(() => {
    if (!hostRef.current || shadowInitRef.current) return;

    shadowInitRef.current = true;
    const shadowRoot = hostRef.current.attachShadow({ mode: 'open' });

    // Add stylesheets - use link tags for better browser caching
    stylesheets.forEach((stylesheet) => {
      if (stylesheet.startsWith('http') || stylesheet.startsWith('/') || stylesheet.includes('?url')) {
        // Use link tag - browser handles caching automatically
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = stylesheet;
        shadowRoot.appendChild(link);
      } else {
        // Inline CSS string - use style tag
        const style = document.createElement('style');
        style.textContent = stylesheet;
        shadowRoot.appendChild(style);
      }
    });

    // Create portal container for Mantine modals
    const portalContainer = document.createElement('div');
    portalContainer.id = 'mantine-portal';
    portalContainer.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9999;';
    shadowRoot.appendChild(portalContainer);
    portalContainerRef.current = portalContainer;
    
    // Add CSS to ensure modal overlays work properly
    const portalStyles = document.createElement('style');
    portalStyles.textContent = `
      #mantine-portal > * {
        pointer-events: auto;
      }
      #mantine-portal [data-mantine-portal] {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
      #mantine-portal div[class*="m_"] {
        background-color: inherit;
      }
    `;
    shadowRoot.appendChild(portalStyles);

    // Create container for React
    const container = document.createElement('div');
    container.id = 'react-root';
    shadowRoot.appendChild(container);
    containerRef.current = container;

    // Create root and render immediately (don't wait for styles)
    rootRef.current = createRoot(container);
    rootRef.current.render(
      <MantineProvider 
        cssVariablesSelector="#react-root"
        getRootElement={() => container}
      >
        {children}
      </MantineProvider>
    );
  }, []); // Only once - shadow DOM setup

  return <div ref={hostRef} />;
};
