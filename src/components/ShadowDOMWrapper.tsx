import { useEffect, useRef, createContext } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { MantineProvider } from '@mantine/core';

interface ShadowDOMWrapperProps {
  children: ReactNode;
  stylesheets?: string[];
}

export const ShadowPortalContext = createContext<HTMLElement | null>(null);

export const ShadowDOMWrapper = ({ children, stylesheets = [] }: ShadowDOMWrapperProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<Root | null>(null);
  const shadowInitRef = useRef(false);
  const portalContainerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Setup shadow DOM once
  useEffect(() => {
    if (!hostRef.current || shadowInitRef.current) return;

    shadowInitRef.current = true;
    const shadowRoot = hostRef.current.attachShadow({ mode: 'open' });

    // Add stylesheets
    stylesheets.forEach(stylesheet => {
      if (stylesheet.startsWith('http') || stylesheet.startsWith('/') || stylesheet.includes('?url')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = stylesheet;
        shadowRoot.appendChild(link);
      } else {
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
      /* Ensure all modal elements have proper styling */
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

    // Create root
    rootRef.current = createRoot(container);
    
    // Initial render
    rootRef.current.render(
      <MantineProvider 
        cssVariablesSelector="#react-root"
        getRootElement={() => container}
      >
        <ShadowPortalContext.Provider value={portalContainer}>
          {children}
        </ShadowPortalContext.Provider>
      </MantineProvider>
    );
  }, [stylesheets]);

  // Re-render when children change (after initial setup)
  useEffect(() => {
    if (!rootRef.current || !portalContainerRef.current || !containerRef.current) return;
    
    rootRef.current.render(
      <MantineProvider 
        cssVariablesSelector="#react-root"
        getRootElement={() => containerRef.current!}
      >
        <ShadowPortalContext.Provider value={portalContainerRef.current}>
          {children}
        </ShadowPortalContext.Provider>
      </MantineProvider>
    );
  }, [children]);

  return <div ref={hostRef} />;
};
