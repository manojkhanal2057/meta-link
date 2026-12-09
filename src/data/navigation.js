/**
 * MetaLink ISP — Mega Navigation
 *
 * Frontend navigation configuration.
 * All detail-page routes below correspond to the React
 * routes created in the previous development phases.
 *
 * Customer portal, payments and partnerships remain
 * inquiry-based until their dedicated modules exist.
 */

export const megaNavigation = [
  // =====================================================
  // 1. RESIDENTIAL
  // =====================================================
  {
    id: "residential",
    label: "Residential",
    to: "/plans",
    kind: "residential",

    cards: [
      {
        title: "Fiber Internet Plans",
        description: "Find the right internet speed and package for your home.",
        to: "/plans",
        icon: "wifi",
        action: "Explore Home Plans",
        featured: true,
      },
      {
        title: "MetaLink Swift",
        description: "Explore our 100 Mbps residential internet package.",
        to: "/plans/swift",
        icon: "wifi",
        action: "View Plan Details",
      },
      {
        title: "MetaLink Plus",
        description: "Discover our 200 Mbps home internet package.",
        to: "/plans/plus",
        icon: "wifi",
        action: "View Plan Details",
      },
      {
        title: "MetaLink Max",
        description: "Explore our 300 Mbps home internet package.",
        to: "/plans/max",
        icon: "wifi",
        action: "View Plan Details",
      },
      {
        title: "Smart Home Wi-Fi",
        description: "Discover Wi-Fi coverage and networking solutions.",
        to: "/services/smart-wifi",
        icon: "router",
        action: "Explore Wi-Fi",
      },
      {
        title: "Digital Entertainment",
        description: "Explore connectivity options for home entertainment.",
        to: "/services",
        icon: "tv",
        action: "View Services",
      },
      {
        title: "Customer Benefits",
        description: "Discover the value behind the MetaLink experience.",
        to: "/#why-us",
        icon: "gift",
        action: "Why MetaLink?",
      },
    ],
  },

  // =====================================================
  // 2. SME — SMALL & MEDIUM ENTERPRISE
  // =====================================================
  {
    id: "sme",
    label: "SME",
    to: "/business",
    kind: "cards",

    cards: [
      {
        title: "Business Broadband",
        description: "Explore connectivity for offices and growing teams.",
        to: "/business/business-broadband",
        icon: "building",
        action: "View Details",
        featured: true,
      },
      {
        title: "Managed Wi-Fi",
        description: "Discover wireless networking options for workplaces.",
        to: "/business/managed-wifi",
        icon: "router",
        action: "Explore Solutions",
      },
      {
        title: "Business Solutions",
        description: "Compare connectivity options for your organization.",
        to: "/business",
        icon: "network",
        action: "Explore Business",
      },
      {
        title: "Request a Consultation",
        description: "Share your business needs and request more information.",
        to: "/contact?plan=Business",
        icon: "headphones",
        action: "Get in Touch",
      },
    ],
  },

  // =====================================================
  // 3. ENTERPRISE
  // =====================================================
  {
    id: "enterprise",
    label: "Enterprise",
    to: "/business",
    kind: "enterprise",

    columns: [
      {
        title: "Connectivity",
        icon: "network",

        links: [
          {
            label: "Dedicated Internet",
            to: "/business/dedicated-internet",
          },
          {
            label: "Business Broadband",
            to: "/business/business-broadband",
          },
          {
            label: "Enterprise Solutions",
            to: "/business",
          },
          {
            label: "Enterprise Consultation",
            to: "/contact?plan=Business",
          },
        ],
      },

      {
        title: "Cloud & Infrastructure",
        icon: "server",

        links: [
          {
            label: "Network Solutions",
            to: "/services/business-connectivity",
          },
          {
            label: "Managed Wi-Fi",
            to: "/business/managed-wifi",
          },
          {
            label: "Managed Services Inquiry",
            to: "/contact?plan=Business",
          },
          {
            label: "Service Overview",
            to: "/services",
          },
        ],
      },

      {
        title: "Business Services",
        icon: "shield",

        links: [
          {
            label: "Business Connectivity",
            to: "/services/business-connectivity",
          },
          {
            label: "Technical Support",
            to: "/services/technical-support",
          },
          {
            label: "Business Support",
            to: "/support",
          },
          {
            label: "Connectivity Assessment",
            to: "/contact?plan=Business",
          },
        ],
      },
    ],
  },

  // =====================================================
  // 4. COMMUNITY
  // =====================================================
  {
    id: "community",
    label: "Community",
    to: "/about",
    kind: "cards",

    cards: [
      {
        title: "Our Vision",
        description: "Discover our vision for a more connected future.",
        to: "/about#mission-vision",
        icon: "heart",
        action: "Learn More",
      },
      {
        title: "Community Connectivity",
        description: "Explore our approach to digital inclusion.",
        to: "/about",
        icon: "users",
        action: "Explore Our Approach",
      },
      {
        title: "Our Services",
        description: "Explore internet and networking solutions.",
        to: "/services",
        icon: "network",
        action: "View Services",
      },
      {
        title: "Partnership Opportunities",
        description: "Connect with us about possible collaborations.",
        to: "/contact",
        icon: "users",
        action: "Get in Touch",
      },
    ],
  },

  // =====================================================
  // 5. COMPANY
  // =====================================================
  {
    id: "company",
    label: "Company",
    to: "/about",
    kind: "cards",

    cards: [
      {
        title: "About MetaLink",
        description: "Learn about our purpose and connectivity vision.",
        to: "/about",
        icon: "building",
        action: "Read More",
        featured: true,
      },
      {
        title: "Our Mission & Vision",
        description: "Explore the ideas shaping our digital future.",
        to: "/about#mission-vision",
        icon: "heart",
        action: "Discover More",
      },
      {
        title: "Our Services",
        description: "Explore internet, business and networking services.",
        to: "/services",
        icon: "layers",
        action: "Explore Services",
      },
      {
        title: "Latest News",
        description: "Read company updates and connectivity news.",
        to: "/news",
        icon: "newspaper",
        action: "Read Latest News",
      },
      {
        title: "Blogs & Insights",
        description: "Discover internet tips and technology guides.",
        to: "/blogs",
        icon: "book-open",
        action: "Explore Blogs",
      },
      {
        title: "Special Offers",
        description: "Explore promotions and package information.",
        to: "/offers",
        icon: "gift",
        action: "View Offers",
      },
      {
        title: "Careers",
        description: "Explore career opportunities at MetaLink.",
        to: "/careers",
        icon: "briefcase",
        action: "Explore Careers",
      },
      {
        title: "Partnerships",
        description: "Connect with us about business collaborations.",
        to: "/contact",
        icon: "users",
        action: "Partner With Us",
      },
      {
        title: "Help & Support",
        description: "Find answers, guidance and assistance.",
        to: "/support",
        icon: "file",
        action: "Visit Help Center",
      },
    ],
  },

  // =====================================================
  // 6. MY METALINK
  // =====================================================
  {
    id: "account",
    label: "My MetaLink",
    to: "/contact",
    kind: "cards",
    align: "right",

    
cards: [
  {
    title: "Customer Account",
    description:
      "Customer portal will be available soon. Contact us for account-related inquiries.",
    to: "/contact?plan=Customer%20Account",
    icon: "user",
    action: "Contact the Team",
  },
  {
    title: "Billing & Payments",
    description:
      "Online billing and payments are not available yet. Contact us for billing information.",
    to: "/contact?plan=Billing%20Inquiry",
    icon: "credit",
    action: "Ask About Billing",
  },
  {
    title: "Customer Support",
    description:
      "Find troubleshooting guides and customer assistance.",
    to: "/support",
    icon: "headphones",
    action: "Get Support",
  },
],
}, 

  // =====================================================
  // 7. HELP
  // =====================================================
  {
    id: "help",
    label: "Help",
    to: "/support",
    kind: "cards",
    align: "right",

    cards: [
      {
        title: "Frequently Asked Questions",
        description: "Answers about plans, pricing and connectivity.",
        to: "/support#faq",
        icon: "help",
        action: "Browse FAQs",
      },
      {
        title: "Contact Support",
        description: "Get help with service or connection inquiries.",
        to: "/contact",
        icon: "headphones",
        action: "Contact Us",
      },
      {
        title: "Wi-Fi Guidance",
        description: "Explore smart Wi-Fi networking information.",
        to: "/services/smart-wifi",
        icon: "router",
        action: "Explore Wi-Fi",
      },
      {
        title: "Check Coverage",
        description: "Explore internet connection availability inquiries.",
        to: "/coverage",
        icon: "map",
        action: "Enter Your Area",
      },
      {
        title: "Technical Support",
        description: "Explore internet troubleshooting and support.",
        to: "/services/technical-support",
        icon: "headphones",
        action: "View Support",
      },
    ],
  },
];
