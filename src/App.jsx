import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import Seo from "./components/Seo";
import About from "./pages/About";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import Tools from "./pages/tools/Tools";
import QRGenerator from "./pages/tools/QRGenerator";
import PasswordGenerator from "./pages/tools/PasswordGenerator";
import "./index.css";

export function AppShell() {
  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">Skip to content</a>
      <Seo />
      <ScrollToTop />
      <Header />
      <main id="main" className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tools/qr-generator" element={<QRGenerator />} />
          <Route
            path="/tools/password-generator"
            element={<PasswordGenerator />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
