import {
  BootstrapHeader,
  BootstrapSidebar,
} from "./components/BootstrapLayout";
import { TailwindCard } from "./components/TailwindCard";
import { MantineCard } from "./components/MantineCard";
import { BootstrapTest } from "./components/BootstrapTest";
import { ScssDemo } from "./components/ScssDemo";
import { RawScssDemo } from "./components/RawScssDemo";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import { HomePage, AboutPage, ContactPage } from "./pages/Pages";
import "./App.css";
import tailwindUrl from "./styles/tailwind.css?url";
import mantineUrl from "@mantine/core/styles.css?url";
import scssUrl from "./styles/demo.scss?url";
import shadowUrl from "./styles/shadow.scss?url";
import { ShadowDOMWrapperOptimized } from "./components/ShadowDOMWrapperOptimized";

function App() {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      {/* Bootstrap Header - Global Bootstrap CSS */}
      <BootstrapHeader />

      <div style={{ display: "flex", flex: 1 }}>
        {/* Bootstrap Sidebar - Global Bootstrap CSS */}
        <BootstrapSidebar />

        {/* Main Content Area - Isolated in Shadow DOM */}
        <main style={{ flex: 1 }}>
          <ShadowDOMWrapperOptimized
            stylesheets={[tailwindUrl, mantineUrl, scssUrl, shadowUrl]}
          >
            <HashRouter>
              {/* Hash Router Navigation */}
              <div
                style={{
                  padding: "1rem",
                  backgroundColor: "#e7f3ff",
                  borderBottom: "2px solid #667eea",
                  marginBottom: "1rem",
                }}
              >
                <nav
                  style={{ display: "flex", gap: "1rem", alignItems: "center" }}
                >
                  <span style={{ fontWeight: "bold", marginRight: "1rem" }}>
                    📍 Hash Router:
                  </span>
                  <Link
                    to="/"
                    style={{ color: "#667eea", textDecoration: "none" }}
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    style={{ color: "#667eea", textDecoration: "none" }}
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    style={{ color: "#667eea", textDecoration: "none" }}
                  >
                    Contact
                  </Link>
                  <Link
                    to="/demos"
                    style={{ color: "#667eea", textDecoration: "none" }}
                  >
                    Demos
                  </Link>
                </nav>
              </div>

              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/demos" element={<DemosPage />} />
              </Routes>
            </HashRouter>
          </ShadowDOMWrapperOptimized>
        </main>
      </div>
    </div>
  );
}

// Demos Page with all components
const DemosPage = () => (
  <div
    style={{ padding: "2rem", backgroundColor: "#f8f9fa", minHeight: "100%" }}
  >
    <h1
      style={{ marginBottom: "1.5rem", fontSize: "2rem", fontWeight: "bold" }}
    >
      Shadow DOM Demo
    </h1>
    <p style={{ marginBottom: "1.5rem", fontSize: "1.25rem" }}>
      Main content area isolated in Shadow DOM
    </p>

    <div
      style={{
        display: "flex",
        gap: "1.5rem",
        flexWrap: "wrap",
        marginBottom: "1.5rem",
      }}
    >
      <div style={{ flex: "1 1 300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>
          🎨 Tailwind Component
        </h3>
        <TailwindCard />
      </div>

      <div style={{ flex: "1 1 300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>
          🎭 Mantine Component
        </h3>
        <MantineCard />
      </div>
    </div>

    <div style={{ marginBottom: "1.5rem" }}>
      <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>
        🛡️ Bootstrap Isolation Test
      </h3>
      <BootstrapTest />
    </div>

    <div style={{ marginBottom: "1.5rem" }}>
      <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>
        🎨 SCSS Demo (?url)
      </h3>
      <ScssDemo />
    </div>

    <div style={{ marginBottom: "1.5rem" }}>
      <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>
        📝 SCSS Demo (?inline)
      </h3>
      <RawScssDemo />
    </div>

    <div
      style={{
        padding: "1rem",
        backgroundColor: "#d1ecf1",
        border: "1px solid #bee5eb",
        borderRadius: "0.25rem",
        color: "#0c5460",
      }}
    >
      <h4 style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>
        How it works:
      </h4>
      <ul style={{ marginBottom: 0, paddingLeft: "1.5rem" }}>
        <li>
          <strong>Bootstrap:</strong> Header & Sidebar use global Bootstrap CSS
        </li>
        <li>
          <strong>Main Content:</strong> Isolated in Shadow DOM, no Bootstrap
          classes
        </li>
        <li>
          <strong>Tailwind & Mantine:</strong> Each in their own Shadow DOM
        </li>
      </ul>
    </div>
  </div>
);

export default App;
