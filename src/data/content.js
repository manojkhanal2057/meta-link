
export const contentTypes = {
  news: {
    title: "News & Updates",
    eyebrow: "LATEST AT METALINK",
    description:
      "Announcements, company updates and connectivity news.",
    path: "/news",
  },
  blogs: {
    title: "Insights & Blogs",
    eyebrow: "EXPLORE & LEARN",
    description:
      "Helpful guides about internet, Wi-Fi and technology.",
    path: "/blogs",
  },
  offers: {
    title: "Special Offers",
    eyebrow: "DISCOVER MORE",
    description:
      "Explore future promotions and connectivity offers.",
    path: "/offers",
  },
};

// All content below is sample/demo content.
export const contents = [
  {
    id: 1,
    type: "news",
    slug: "welcome-to-metalink",
    category: "Company Updates",
    title: "Introducing the MetaLink Website Concept",
    excerpt:
      "Explore our vision for a modern digital connectivity experience.",
    paragraphs: [
      "MetaLink is being developed as an internet service provider website concept focused on residential and business connectivity.",
      "The website brings together internet packages, business solutions, customer support information and digital services.",
      "Official company announcements will replace this sample article when verified information becomes available.",
    ],
    highlights: [
      "Residential internet information",
      "Business connectivity solutions",
      "Customer-focused website experience",
    ],
    image: "/images/content/company.svg",
    isDemo: true,
  },
  {
    id: 2,
    type: "news",
    slug: "digital-connectivity-vision",
    category: "Company Updates",
    title: "Our Vision for Digital Connectivity",
    excerpt:
      "Understanding the connectivity goals represented by MetaLink.",
    paragraphs: [
      "Digital connectivity can support communication, education, business and entertainment.",
      "MetaLink's website concept explores ways to make information about connectivity services more accessible.",
    ],
    highlights: [
      "Digital accessibility",
      "Clear service information",
      "Community-focused thinking",
    ],
    image: "/images/content/connectivity.svg",
    isDemo: true,
  },
  {
    id: 3,
    type: "blogs",
    slug: "improve-home-wifi",
    category: "Wi-Fi Tips",
    title: "5 Simple Ways to Improve Your Home Wi-Fi",
    excerpt:
      "Practical tips for better wireless connectivity at home.",
    paragraphs: [
      "Your router's location can make a noticeable difference to Wi-Fi coverage.",
      "Place the router in a central, elevated location when practical. Avoid placing it behind large metal objects or inside enclosed cabinets.",
      "Keep router firmware updated and use a strong Wi-Fi password.",
      "For larger homes, consider an appropriately designed mesh or access-point setup.",
    ],
    highlights: [
      "Choose a central router location",
      "Reduce interference from nearby devices",
      "Keep equipment updated",
      "Use secure passwords",
      "Review coverage needs before adding equipment",
    ],
    image: "/images/content/wifi.svg",
    isDemo: true,
  },
  {
    id: 4,
    type: "blogs",
    slug: "choose-internet-speed",
    category: "Internet Guide",
    title: "How to Choose the Right Internet Speed",
    excerpt:
      "Understand what matters when choosing an internet package.",
    paragraphs: [
      "The right internet speed depends on your household's actual usage.",
      "Consider simultaneous video calls, online learning, streaming, gaming and file downloads.",
      "Your Wi-Fi setup, connected devices and service conditions can also affect real-world performance.",
    ],
    highlights: [
      "Count simultaneous users",
      "Consider streaming and video calls",
      "Review upload requirements",
      "Compare prices and service terms",
    ],
    image: "/images/content/speed.svg",
    isDemo: true,
  },
  {
    id: 5,
    type: "offers",
    slug: "home-fiber-packages",
    category: "Residential",
    title: "Explore Home Fiber Package Options",
    excerpt:
      "Discover internet package options for different home needs.",
    paragraphs: [
      "MetaLink's demonstration website presents a selection of residential package concepts.",
      "Actual promotional discounts, eligibility, package availability and final prices have not been confirmed.",
    ],
    highlights: [
      "Compare package speeds",
      "Explore available options",
      "Request connection information",
    ],
    image: "/images/content/home.svg",
    cta: "Explore Internet Plans",
    ctaLink: "/plans",
    isDemo: true,
  },
  {
    id: 6,
    type: "offers",
    slug: "business-connectivity-options",
    category: "Business",
    title: "Explore Business Connectivity Options",
    excerpt:
      "Connectivity options for offices and growing organizations.",
    paragraphs: [
      "Businesses can explore broadband, dedicated connectivity and managed Wi-Fi concepts.",
      "A final commercial quotation depends on technical feasibility, business needs and confirmed service terms.",
    ],
    highlights: [
      "Business broadband",
      "Dedicated connectivity planning",
      "Managed Wi-Fi consultation",
    ],
    image: "/images/content/business.svg",
    cta: "Explore Business Solutions",
    ctaLink: "/business",
    isDemo: true,
  },
];
