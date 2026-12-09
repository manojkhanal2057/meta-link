import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Careers from "./pages/Careers";
import CareerDetails from "./pages/CareerDetails";
import PlanDetails from "./pages/PlanDetails";
import BusinessDetails from "./pages/BusinessDetails";
import ServiceDetails from "./pages/ServiceDetails";
import ContentListing from "./pages/ContentListing";
import ContentDetails from "./pages/ContentDetails";
import SupportCenter from "./pages/SupportCenter";
import CoveragePage from "./pages/CoveragePage";
import LegalPage from "./pages/LegalPage";
import NotFound from "./pages/NotFound";
import SEOManager from "./components/SEOManager";
import {
  PlansPage,
  BusinessPage,
  ServicesPage,
  AboutPage,
  ContactPage,
} from "./pages/InnerPages";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
      return;
    }

    let id;

    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      id = hash.slice(1);
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);

      if (target) {
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <SEOManager />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/business/:slug" element={<BusinessDetails />} />

          <Route path="/business" element={<BusinessPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/support" element={<SupportCenter />} />
          <Route path="/coverage" element={<CoveragePage />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:id" element={<CareerDetails />} />
          <Route path="/plans" element={<PlansPage />} />

          <Route
            path="/privacy-policy"
            element={<LegalPage slug="privacy-policy" />}
          />
          <Route path="/terms" element={<LegalPage slug="terms" />} />
          <Route
            path="/fair-usage-policy"
            element={<LegalPage slug="fair-usage-policy" />}
          />
          <Route
            path="/refund-policy"
            element={<LegalPage slug="refund-policy" />}
          />

          <Route path="/services/:slug" element={<ServiceDetails />} />

          <Route path="/plans/:slug" element={<PlanDetails />} />

          {/* News */}
          <Route path="/news" element={<ContentListing />} />
          <Route path="/news/:slug" element={<ContentDetails />} />

          {/* Blogs */}
          <Route path="/blogs" element={<ContentListing />} />
          <Route path="/blogs/:slug" element={<ContentDetails />} />

          {/* Offers */}
          <Route path="/offers" element={<ContentListing />} />
          <Route path="/offers/:slug" element={<ContentDetails />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
