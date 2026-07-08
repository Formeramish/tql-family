export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; accent?: string }[];
}

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About TQL", href: "/about" },
  {
    label: "Our Companies",
    href: "/companies",
    children: [
      { label: "TQL Business Solutions", href: "/business-solutions", accent: "#D4A437" },
      { label: "TQL Software Solutions", href: "/software-solutions", accent: "#19B8A6" },
      { label: "TQL Acquisition Solutions", href: "/acquisition-solutions", accent: "#12715B" },
      { label: "TQL Equipment Sales", href: "/equipment-sales", accent: "#B36B2C" },
    ],
  },
  { label: "Vision & Values", href: "/vision-values" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation = {
  company: [
    { label: "About TQL", href: "/about" },
    { label: "Our Companies", href: "/companies" },
    { label: "Vision & Values", href: "/vision-values" },
    { label: "Resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ],
  tqlCompanies: [
    { label: "TQL Business Solutions", href: "/business-solutions", external: "https://tqlbusiness.com" },
    { label: "TQL Software Solutions", href: "/software-solutions", external: "https://tqlsoftware.com" },
    { label: "TQL Acquisition Solutions", href: "/acquisition-solutions", external: "https://tqlacquisition.com" },
    { label: "TQL Equipment Sales", href: "/equipment-sales", external: "https://tqlequipment.com" },
  ],
};