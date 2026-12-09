
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { plans } from "../data/site";
import { businessSolutions } from "../data/business";
import { services } from "../data/services";
import { contents } from "../data/content";
import { legalPages } from "../data/legal";

const siteName = "MetaLink";

const pages = {
  "/": {
    title: "Home Internet & Business Connectivity",
    description:
      "Explore the MetaLink concept for residential internet, business connectivity and smart Wi-Fi solutions.",
  },
  "/plans": {
    title: "Residential Internet Plans",
    description:
      "Compare MetaLink residential internet package concepts, speeds and features.",
  },
  "/business": {
    title: "Business & Enterprise Solutions",
    description:
      "Explore business broadband, dedicated internet and managed Wi-Fi solutions.",
  },
  "/services": {
    title: "Internet & Networking Services",
    description:
      "Discover home fiber, smart Wi-Fi, business connectivity and technical support information.",
  },
  "/about": {
    title: "About MetaLink",
    description:
      "Learn about the MetaLink vision, mission, values and approach to digital connectivity.",
  },
  "/careers": {
    title: "Careers",
    description:
      "Explore career information and demonstration vacancies at MetaLink.",
  },
  "/news": {
    title: "News & Updates",
    description:
      "Explore MetaLink news and company update examples.",
  },
  "/blogs": {
    title: "Internet Tips & Technology Blogs",
    description:
      "Read helpful guides on home Wi-Fi, internet speeds and connectivity.",
  },
  "/offers": {
    title: "Internet Offers",
    description:
      "Explore illustrative residential and business connectivity offers.",
  },
  "/support": {
    title: "Help & Support Center",
    description:
      "Find internet troubleshooting guides, frequently asked questions and support information.",
  },
  "/coverage": {
    title: "Coverage Inquiry",
    description:
      "Prepare a location inquiry about internet connectivity availability.",
  },
  "/contact": {
    title: "Contact MetaLink",
    description:
      "Find contact and connection inquiry information for MetaLink.",
  },
};

function getPage(pathname) {
  if (pages[pathname]) return pages[pathname];

  const parts = pathname.split("/").filter(Boolean);
  const [section, slug] = parts;

  if (parts.length === 2) {
    const plan =
      section === "plans"
        ? plans.find((item) => item.id === slug)
        : null;

    if (plan) {
      return {
        title: `MetaLink ${plan.name} — ${plan.speed} Mbps`,
        description: plan.description || plan.summary,
      };
    }

    const business =
      section === "business"
        ? businessSolutions.find((item) => item.id === slug)
        : null;

    if (business) {
      return {
        title: business.name,
        description: business.summary,
      };
    }

    const service =
      section === "services"
        ? services.find((item) => item.id === slug)
        : null;

    if (service) {
      return {
        title: service.title,
        description: service.summary,
      };
    }

    if (["news", "blogs", "offers"].includes(section)) {
      const article = contents.find(
        (item) =>
          item.type === section && item.slug === slug
      );

      if (article) {
        return {
          title: article.title,
          description: article.excerpt,
        };
      }
    }

    if (section === "careers") {
      return {
        title: "Career Opportunity",
        description: "Explore position details and application information.",
      };
    }
  }

  const legal = legalPages[pathname.slice(1)];

  if (legal) {
    return {
      title: legal.title,
      description: legal.description,
    };
  }

  return {
    title: "Page Not Found",
    description: "Find your way back to the MetaLink website.",
  };
}

export default function SEOManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPage(pathname);

    document.title = `${page.title} | ${siteName}`;

    let description = document.querySelector(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.setAttribute("name", "description");
      document.head.appendChild(description);
    }

    description.setAttribute(
      "content",
      page.description || ""
    );
  }, [pathname]);

  return null;
}
