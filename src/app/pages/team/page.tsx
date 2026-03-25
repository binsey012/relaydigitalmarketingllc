import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { getUnsplashImages } from "@/lib/unsplash";

export const metadata = {
  title: "Our Team | Relay Digital Marketing LLC",
  description:
    "Meet the strategists, designers, and growth operators behind Relay Digital Marketing LLC.",
};

const teamMembers = [
  {
    name: "Maya Bennett",
    role: "Managing Director",
    description:
      "Leads strategy engagements, executive alignment, and growth planning for clients that need faster decision velocity.",
  },
  {
    name: "Ethan Cole",
    role: "Head of Web Experience",
    description:
      "Architects full-page marketing sites that balance premium presentation, technical SEO, and conversion performance.",
  },
  {
    name: "Priya Raman",
    role: "Performance Marketing Lead",
    description:
      "Builds paid media and attribution systems that connect campaign execution to qualified pipeline and ROI clarity.",
  },
  {
    name: "Jordan Blake",
    role: "Content Strategy Director",
    description:
      "Designs authority-building editorial systems that support search visibility, buyer trust, and conversion sequencing.",
  },
];

export default async function TeamPage() {
  const images = await getUnsplashImages("professional marketing team portrait office", 4);

  return (
    <main>
      <PageHero
        eyebrow="Pages / Our Team"
        title="The team building high-trust digital experiences for modern brands."
        description="Relay Digital Marketing LLC combines leadership, design, engineering, media, and content strategy into one delivery team focused on measurable business growth."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {teamMembers.map((member, index) => {
            const image = images[index] ?? images[0];

            return (
              <article key={member.name} className="soft-card overflow-hidden rounded-[2rem]">
                <div className="relative h-80 overflow-hidden">
                  {image ? (
                    <Image
                      src={image.url}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      sizes="(max-width: 1280px) 50vw, 25vw"
                      className="object-cover"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.04),rgba(17,17,17,0.55))]" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">{member.role}</p>
                  <h2 className="mt-2 text-2xl font-bold text-white">{member.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#c7c0a6]">{member.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}