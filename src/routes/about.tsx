import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { settingsQuery, useSettings } from "@/lib/settings";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(settingsQuery),
  head: ({ loaderData }) => {
    const title = `About — ${loaderData?.branding.name ?? "Store"}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData?.about.heading ?? "Our story." },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData?.about.heading ?? "Our story." },
        { property: "og:site_name", content: loaderData?.branding.name ?? "Store" },
      ],
    };
  },
  component: About,
});

function About() {
  const { about } = useSettings();
  const introduction = about.introduction.split(/\n{2,}/).filter(Boolean);
  const story = about.story.split(/\n{2,}/).filter(Boolean);
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <p className="eyebrow text-muted-foreground">About us</p>
      <h1 className="mt-3 text-5xl md:text-6xl">{about.heading}</h1>
      <img
        src={hero}
        alt="Two models in matching cream linen blazers"
        loading="lazy"
        className="mt-10 aspect-[16/9] w-full object-cover object-top"
      />
      <div className="mt-10 grid gap-8 text-muted-foreground md:grid-cols-2">
        {introduction.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
      <section className="mt-16 max-w-3xl">
        <h2 className="text-4xl">{about.storyHeading}</h2>
        <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
          {story.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
