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

export const ShadowDOMWrapperV2 = ({ children, stylesheets = [] }: ShadowDOMWrapperProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<Root | null>(null);
  const shadowInitRef = useRef(false);

  useEffect(() => {
    if (!hostRef.current || shadowInitRef.current) return;

    shadowInitRef.current = true;
    const shadowRoot = hostRef.current.attachShadow({ mode: 'open' });

    // Constructable Stylesheets API - Modern approach
    const loadStylesheets = async () => {
      const sheets: CSSStyleSheet[] = [];
      
      for (const stylesheet of stylesheets) {
        if (stylesheet.startsWith('http') || stylesheet.startsWith('/') || stylesheet.includes('?url')) {
          // Fetch CSS và tạo CSSStyleSheet
          try {
            const response = await fetch(stylesheet);
            const css = await response.text();
            const sheet = new CSSStyleSheet();
            await sheet.replace(css);
            sheets.push(sheet);
          } catch (error) {
            console.warn(`Failed to load stylesheet: ${stylesheet}`, error);
            // Fallback to link tag
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = stylesheet;
            shadowRoot.appendChild(link);
          }
        } else {
          // Inline CSS string
          const sheet = new CSSStyleSheet();
          await sheet.replace(stylesheet);
          sheets.push(sheet);
        }
      }
      
      // Apply all stylesheets at once - ZERO HTTP requests after first load
      if ('adoptedStyleSheets' in shadowRoot) {
        (shadowRoot as any).adoptedStyleSheets = sheets;
      }
    };

    loadStylesheets();

    // Create portal container for Mantine modals
    const portalContainer = document.createElement('div');
    portalContainer.id = 'mantine-portal';
    portalContainer.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9999;';
    shadowRoot.appendChild(portalContainer);
    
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

    // Create root and render
    rootRef.current = createRoot(container);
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
  }, []);

  // Update children when they change
  useEffect(() => {
    if (!rootRef.current) return;
    
    const shadowRoot = hostRef.current?.shadowRoot;
    if (!shadowRoot) return;
    
    const portalContainer = shadowRoot.querySelector('#mantine-portal') as HTMLDivElement;
    const container = shadowRoot.querySelector('#react-root') as HTMLDivElement;
    
    if (!container || !portalContainer) return;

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
  }, [children]);

  return <div ref={hostRef} />;
};
