
export const supportGuides = [
  {
    id: "no-internet",
    icon: "wifi-off",
    title: "No Internet Connection",
    category: "Connection",
    description: "Basic checks when your internet stops working.",
    steps: [
      "Check that your router and fiber equipment have power.",
      "Check cables without disconnecting the fiber connector.",
      "Look for unusual warning lights such as LOS on the fiber device.",
      "Restart your Wi-Fi router once and allow it to reconnect.",
      "If the problem continues, contact your internet provider.",
    ],
  },
  {
    id: "slow-internet",
    icon: "gauge",
    title: "Slow Internet Speed",
    category: "Performance",
    description: "Identify common causes of slow connectivity.",
    steps: [
      "Test the connection near your Wi-Fi router.",
      "Pause large downloads on other devices.",
      "Compare results on Wi-Fi and a wired connection if available.",
      "Check whether your device is connected to 2.4 GHz or 5 GHz Wi-Fi.",
      "Contact support if performance remains unexpectedly poor.",
    ],
  },
  {
    id: "wifi-coverage",
    icon: "router",
    title: "Poor Wi-Fi Coverage",
    category: "Wi-Fi",
    description: "Improve the wireless signal around your home.",
    steps: [
      "Place the router in a central, open location.",
      "Avoid positioning it behind metal objects or thick walls.",
      "Reduce interference from nearby electronic equipment.",
      "Consider access points or mesh Wi-Fi for larger properties.",
    ],
  },
  {
    id: "wifi-security",
    icon: "shield-check",
    title: "Wi-Fi Security",
    category: "Security",
    description: "Keep your home network more secure.",
    steps: [
      "Use a strong, unique Wi-Fi password.",
      "Use WPA2-AES or WPA3 security when supported.",
      "Keep router firmware updated.",
      "Change default administrator credentials.",
      "Avoid sharing the router administrator password.",
    ],
  },
];

export const supportFaqs = [
  {
    question: "How do I request a new internet connection?",
    answer:
      "Explore residential plans and open the contact page. Final availability and installation arrangements require confirmation.",
  },
  {
    question: "How can I check network coverage?",
    answer:
      "Open the Coverage page and enter your area. This frontend prepares a location inquiry; it does not check a live coverage database.",
  },
  {
    question: "Why is my internet speed slower over Wi-Fi?",
    answer:
      "Wireless performance can vary because of distance, interference, router capabilities and connected devices. A wired test may help identify Wi-Fi limitations.",
  },
  {
    question: "Are package prices and installation fees final?",
    answer:
      "No. Demonstration prices and installation details must be replaced with verified commercial information before launch.",
  },
  {
    question: "Can I pay my bill online?",
    answer:
      "Online payment integration is not available in the current frontend. Do not enter payment information until an official, verified payment system is available.",
  },
];
