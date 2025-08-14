export interface NavItem {
  id: number;
  label: string;
  path: string;
}

export const navItems: NavItem[] = [
  { id: 1, label: "Home", path: "/" },
  { id: 2, label: "Features", path: "#features" },
  { id: 3, label: "How it works?", path: "#how-it-works" },
  { id: 4, label: "Pricing", path: "#pricing" },
  { id: 5, label: "FAQs", path: "#faqs" },
  { id: 6, label: "Contact us", path: "#contact" },
];
