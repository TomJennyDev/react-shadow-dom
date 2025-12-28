# React Shadow DOM - CSS Isolation Demo

A production-ready example of using **Shadow DOM** in React to isolate styles between multiple CSS frameworks (Bootstrap, Tailwind CSS v4, and Mantine v7) in a single application.

## 🎯 Overview

This project demonstrates how to achieve **complete CSS isolation** using Shadow DOM, allowing multiple CSS frameworks to coexist without conflicts:

- **Bootstrap 5**: Used for global Header and Sidebar
- **Tailwind CSS v4**: Isolated in Shadow DOM for utility-first styling
- **Mantine v7**: Isolated in Shadow DOM for component library
- **SCSS Support**: Custom styles with preprocessing

## ✨ Features

- ✅ **Zero CSS conflicts** between frameworks
- ✅ **Optimized performance** with preloading and browser caching
- ✅ **Mantine Modal support** in Shadow DOM with portal
- ✅ **React Router** (HashRouter) working inside Shadow DOM
- ✅ **No Context API** - components auto-discover Shadow DOM
- ✅ **TypeScript** support
- ✅ **Production ready** with relative path configuration

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ShadowDOMWrapperOptimized.tsx  # Shadow DOM wrapper with optimizations
│   ├── BootstrapLayout.tsx            # Header & Sidebar (Bootstrap global)
│   ├── TailwindCard.tsx               # Tailwind utilities (isolated)
│   ├── MantineCard.tsx                # Mantine components (isolated)
│   ├── BootstrapTest.tsx              # Bootstrap isolation test
│   ├── ScssDemo.tsx                   # SCSS demo with ?url
│   └── RawScssDemo.tsx                # SCSS demo with ?inline
├── pages/
│   └── Pages.tsx                      # Route components
├── styles/
│   ├── tailwind.css                   # Tailwind v4 imports
│   ├── demo.scss                      # SCSS demo file
│   └── shadow.scss                    # Small SCSS example
├── App.tsx                            # Main app with routing
└── main.tsx                           # Entry point
```

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open browser at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build uses relative paths (`base: './'`) for deployment flexibility.

## 🔑 Key Concepts

### 1. Shadow DOM Wrapper

The `ShadowDOMWrapperOptimized` component creates an isolated styling context:

```tsx
<ShadowDOMWrapperOptimized
  stylesheets={[tailwindUrl, mantineUrl, scssUrl]}
>
  <YourComponents />
</ShadowDOMWrapperOptimized>
```

**Features:**
- Preloads stylesheets for better performance
- Uses `<link>` tags for browser caching
- Creates portal container for Mantine modals
- No Context API needed

### 2. CSS Loading Strategy

```tsx
// Import with ?url suffix for external loading
import tailwindUrl from './styles/tailwind.css?url';
import mantineUrl from '@mantine/core/styles.css?url';

// Benefits:
// ✅ Browser caching
// ✅ Smaller bundle size
// ✅ Parallel loading
```

### 3. Modal Support

Mantine modals work in Shadow DOM using `getRootNode()`:

```tsx
const [portalTarget, setPortalTarget] = useState<HTMLElement | undefined>();
const cardRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (cardRef.current) {
    const shadowRoot = cardRef.current.getRootNode() as ShadowRoot;
    const portal = shadowRoot.getElementById('mantine-portal');
    if (portal) setPortalTarget(portal);
  }
}, []);

<Modal portalProps={portalTarget ? { target: portalTarget } : undefined}>
```

### 4. Routing Inside Shadow DOM

HashRouter is placed **inside** Shadow DOM to preserve React Context:

```tsx
<ShadowDOMWrapperOptimized>
  <HashRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/demos" element={<DemosPage />} />
    </Routes>
  </HashRouter>
</ShadowDOMWrapperOptimized>
```

## 📦 Tech Stack

- **React 18+** - UI library with createRoot
- **TypeScript** - Type safety
- **Vite 5** - Build tool and dev server
- **Bootstrap 5** - Global layout framework
- **Tailwind CSS v4** - Utility-first CSS (with @tailwindcss/vite)
- **Mantine v7** - React component library
- **SASS** - CSS preprocessing
- **React Router DOM** - Client-side routing

## 🎨 Architecture

```
┌─────────────────────────────────────────┐
│  Document (Global)                      │
│  ┌───────────────────────────────────┐ │
│  │ Bootstrap CSS                      │ │
│  │ - Header (blue navbar)            │ │
│  │ - Sidebar (dark)                  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ #shadow-root (Isolated)           │ │
│  │ ┌─────────────────────────────┐  │ │
│  │ │ Tailwind CSS                │  │ │
│  │ │ - Gradient backgrounds      │  │ │
│  │ │ - Utility classes           │  │ │
│  │ └─────────────────────────────┘  │ │
│  │                                   │ │
│  │ ┌─────────────────────────────┐  │ │
│  │ │ Mantine UI                  │  │ │
│  │ │ - Card components           │  │ │
│  │ │ - Buttons, Badges           │  │ │
│  │ │ - Modal with portal         │  │ │
│  │ └─────────────────────────────┘  │ │
│  │                                   │ │
│  │ ┌─────────────────────────────┐  │ │
│  │ │ SCSS Custom Styles          │  │ │
│  │ └─────────────────────────────┘  │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

## 🔍 Verification

Open DevTools and inspect the DOM:

1. **Bootstrap elements** - In regular DOM tree
2. **Tailwind/Mantine elements** - Inside `#shadow-root` (open)
3. **Styles** - Check `<link>` tags inside shadow root
4. **Modal** - Renders in `#mantine-portal` inside shadow root

## ⚡ Performance Optimizations

1. **Preloading**: Stylesheets are preloaded early with `<link rel="preload">`
2. **Browser Caching**: Using `?url` suffix for external CSS files
3. **Single Render**: Shadow DOM setup runs once, no re-renders
4. **No Context Overhead**: Components use `getRootNode()` instead of Context API
5. **Relative Paths**: Build configured for any deployment location

## 🛠️ Configuration

### Vite Config

```ts
// vite.config.ts
export default defineConfig({
  base: './',  // Relative paths for production
  plugins: [
    react(),
    tailwindcss()  // Tailwind v4 plugin
  ]
});
```

### Tailwind v4

```css
/* src/styles/tailwind.css */
@import "tailwindcss";
```

## 📝 Use Cases

- **Micro-frontends**: Isolate styles between independent modules
- **Widget embedding**: Embed components in external sites without CSS leaks
- **Design systems**: Test multiple theme implementations
- **Framework migration**: Run old and new CSS frameworks side-by-side
- **Third-party components**: Prevent style pollution

## 🐛 Common Issues

### Styles not applying?

- Check `<link>` tags are in shadow root, not `<head>`
- Verify CSS files are loaded (Network tab)
- Ensure `?url` suffix is used for imports

### Modal not showing?

- Confirm portal container exists in shadow root
- Check `portalProps` is set correctly
- Verify z-index in portal styles

### Routing not working?

- HashRouter must be inside Shadow DOM wrapper
- Check browser console for errors
- Ensure base path is set correctly

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT

## 🙏 Acknowledgments

- [React Documentation](https://react.dev) - createRoot API
- [Mantine](https://mantine.dev) - Portal support
- [Tailwind CSS](https://tailwindcss.com) - v4 architecture
- [Web Components](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_shadow_DOM) - Shadow DOM API

---

**Built with ❤️ using React + Shadow DOM**
