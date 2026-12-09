// Sample business data. Replace all placeholder plans, prices and coverage before launch.
export const COMPANY = {
  name: 'MetaLink',
  tagline: 'Your World, Connected.',
  region: 'Sudurpashchim, Nepal',
  email: '', // Populate a verified customer-service address before going live.
  phone: '', // Populate a verified phone number before going live.
};

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Residential', to: '/plans', children: [
    { label: 'Home Internet Plans', to: '/plans' },
    { label: 'Wi-Fi Solutions', to: '/services#home-wifi' },
    { label: 'Why MetaLink?', to: '/#why-us' },
  ] },
  { label: 'Business', to: '/business', children: [
    { label: 'Business Broadband', to: '/business' },
    { label: 'Dedicated Connectivity', to: '/business#solutions' },
    { label: 'Managed Wi-Fi', to: '/business#solutions' },
  ] },
  { label: 'Our Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Support', to: '/support', children: [
    { label: 'Help & FAQs', to: '/support' },
    { label: 'Request a Connection', to: '/contact' },
    { label: 'Coverage Inquiry', to: '/#coverage' },
  ] },
];


export const plans = [
  {
    id: "swift",
    name: "Swift",
    speed: 100,
    monthly: 1199,
    yearly: 11990,
    popular: false,
    summary: "Made for everyday connectivity",
    tagline: "Everyday browsing, learning and entertainment.",
    description:
      "A practical home internet package concept for browsing, online learning, video calls and everyday family connectivity.",
    features: [
      "Great for browsing and online classes",
      "Dual-band router option",
      "Technical assistance",
      "Multi-device browsing",
    ],
    idealFor: [
      "Students and online classes",
      "Daily browsing and social media",
      "Video calls and casual streaming",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    speed: 200,
    monthly: 1499,
    yearly: 14990,
    popular: true,
    summary: "A smart pick for busy households",
    tagline: "More speed for everything happening at home.",
    description:
      "A balanced home internet package concept for households where multiple people work, learn, stream and connect at the same time.",
    features: [
      "Smooth HD streaming",
      "Video calls and work-from-home use",
      "Dual-band router option",
      "Priority installation inquiry",
    ],
    idealFor: [
      "Families with multiple connected devices",
      "Work from home and online meetings",
      "Entertainment and regular streaming",
    ],
  },
  {
    id: "max",
    name: "Max",
    speed: 300,
    monthly: 1899,
    yearly: 18990,
    popular: false,
    summary: "Extra power for connected homes",
    tagline: "More room for your connected lifestyle.",
    description:
      "A higher-speed residential package concept for larger households, frequent streaming, gaming and bandwidth-intensive activities.",
    features: [
      "Multiple streams and gaming",
      "Work-from-home ready",
      "Whole-home Wi-Fi options",
      "Priority support inquiry",
    ],
    idealFor: [
      "Larger connected households",
      "Gaming and high-quality streaming",
      "Multiple simultaneous users",
    ],
  },
];


export const faqs = [
  { question: 'How do I request a new internet connection?', answer: 'Choose a package and select Request Connection, or open the contact form. Our future team can then verify coverage, installation availability, and final pricing.' },
  { question: 'Is MetaLink available in my area?', answer: 'The current location selector is a demonstration, not a live coverage database. Actual feasibility must be confirmed by the ISP team before any installation is promised.' },
  { question: 'Are the displayed prices final?', answer: 'No. All prices and plan specifications on this starter website are illustrative. Replace them with approved tariffs, taxes and terms before publishing.' },
  { question: 'Can I upgrade my internet plan later?', answer: 'The website can support upgrade requests once the ISP defines its actual eligibility, billing rules, customer accounts and backend workflows.' },
];
