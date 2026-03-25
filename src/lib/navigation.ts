export type NavItem = {
  label: string;
  href?: string;
  children?: NavItem[];
};

export const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Momentum Overview", href: "/home/momentum-overview" },
      { label: "Conversion Roadmap", href: "/home/conversion-roadmap" },
    ],
  },
  {
    label: "Pages",
    href: "/pages/about",
    children: [
      { label: "About Relay", href: "/pages/about" },
      { label: "Our Team", href: "/pages/team" },
      { label: "Our Process", href: "/pages/process" },
      { label: "FAQs", href: "/pages/faqs" },
      { label: "Contact", href: "/pages/contact" },
    ],
  },
  {
    label: "Services",
    href: "/services/strategy",
    children: [
      { label: "Project & Product Strategy", href: "/services/strategy" },
      { label: "Enterprise Web Solutions", href: "/services/web-solutions" },
      { label: "High-Impact Content Marketing", href: "/services/content-marketing" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Portfolio Grid", href: "/projects" },
      {
        label: "Case Studies",
        href: "/projects/case-studies",
        children: [
          { label: "Velocity Commerce", href: "/projects/case-study/velocity-commerce" },
          { label: "SaaS Funnel Sprint", href: "/projects/case-study/saas-funnel-sprint" },
        ],
      },
    ],
  },
  {
    label: "News",
    href: "/news",
    children: [
      { label: "Blog Hub", href: "/blog" },
      { label: "Insights Hub", href: "/news/insights-hub" },
      { label: "AI Attribution in 2026", href: "/news/ai-attribution-2026" },
      { label: "Engineering Fast Funnels", href: "/news/engineering-fast-funnels" },
    ],
  },
];
