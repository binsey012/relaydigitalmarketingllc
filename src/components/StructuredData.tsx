type StructuredDataProps = {
  pageName?: string;
};

export function StructuredData({ pageName = "Relay Digital Marketing LLC" }: StructuredDataProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Relay Digital Marketing LLC",
    url: "https://relaydigitalmarketing.com",
    logo: "https://relaydigitalmarketing.com/relay-logo.svg",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp",
    description:
      "ROI-focused digital strategy and custom web development for high-growth organizations.",
    email: "contact@relaydigitalmarketing.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Momentum Way",
      addressLocality: "Tech City",
    },
    areaServed: "Worldwide",
    serviceType: [
      "Project & Product Strategy",
      "Enterprise Web Solutions",
      "High-Impact Content Marketing",
    ],
    sameAs: ["https://www.linkedin.com", "https://x.com"],
    mainEntityOfPage: pageName,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
