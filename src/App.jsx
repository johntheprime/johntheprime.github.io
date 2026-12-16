import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import Seo from "./components/Seo";
import LocaleProvider from "./i18n/LocaleProvider";
import { useLocale } from "./i18n/locale-context";
import { localizePath, locales } from "./i18n/locales";
import About from "./pages/About";
import Downloads from "./pages/Downloads";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import Tools from "./pages/tools/Tools";
import QRGenerator from "./pages/tools/QRGenerator";
import PasswordGenerator from "./pages/tools/PasswordGenerator";
import ImageCompressor from "./pages/tools/ImageCompressor";
import "./index.css";

const pageRoutes = [
  { path: "/", Component: Home },
  { path: "/projects", Component: Projects },
  { path: "/projects/:slug", Component: ProjectDetail },
  { path: "/tools", Component: Tools },
  { path: "/tools/qr-generator", Component: QRGenerator },
  { path: "/tools/password-generator", Component: PasswordGenerator },
  { path: "/tools/image-compressor", Component: ImageCompressor },
  { path: "/downloads", Component: Downloads },
  { path: "/about", Component: About },
];

function toRoutePath(path, localeCode) {
  const localized = localizePath(path, localeCode);
  return localized === "/" ? "/" : localized.replace(/\/$/, "");
}

function Shell() {
  const { content, path } = useLocale();

  return (
    <ErrorBoundary copy={content.error} homePath={path("/")}>
      <a className="skip-link" href="#main">{content.ui.skipToContent}</a>
      <Seo />
      <ScrollToTop />
      <Header />
      <main id="main" className="site-main">
        <Routes>
          {locales.flatMap((locale) =>
            pageRoutes.map((route) => (
              <Route
                key={`${locale.code}:${route.path}`}
                path={toRoutePath(route.path, locale.code)}
                element={<route.Component />}
              />
            )),
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ErrorBoundary>
  );
}

export function AppShell() {
  return (
    <LocaleProvider>
      <Shell />
    </LocaleProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
