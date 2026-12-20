import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { settingsQuery, useSettings } from "@/lib/settings";
import { btn } from "@/components/site";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(settingsQuery),
  head: ({ loaderData }) => {
    const title = `Contact — ${loaderData?.branding.name ?? "Store"}`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: `Contact the ${loaderData?.branding.name ?? "store"} team.`,
        },
        { property: "og:title", content: title },
        { property: "og:description", content: "Get in touch." },
        { property: "og:site_name", content: loaderData?.branding.name ?? "Store" },
      ],
    };
  },
  component: Contact,
});

const field =
  "w-full border-b border-foreground/40 bg-transparent py-3 text-sm outline-none focus:border-accent";

function Contact() {
  const { store } = useSettings();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const { error } = await supabase.from("messages").insert({
      name: String(f.get("name")),
      email: String(f.get("email")),
      message: String(f.get("message")),
    });
    if (error) return void toast.error("Couldn't send. Please try again.");
    form.reset();
    toast.success("Message sent — we'll be in touch.");
  }
  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-5 py-14 md:grid-cols-2">
      <div>
        <h1 className="text-5xl">Contact</h1>
        <p className="mt-4 text-muted-foreground">
          Questions about sizing, orders or exchanges? We reply within a day.
        </p>
        <div className="mt-8 space-y-2 text-sm">
          <p>{store.email}</p>
          <p>{store.phone}</p>
          <p>{store.hours}</p>
        </div>
      </div>
      <form className="space-y-4" onSubmit={submit}>
        <input name="name" required maxLength={100} placeholder="Name" className={field} />
        <input
          name="email"
          required
          type="email"
          maxLength={255}
          placeholder="Email"
          className={field}
        />
        <textarea
          name="message"
          required
          maxLength={2000}
          placeholder="Message"
          rows={5}
          className={field}
        />
        <button className={btn}>Send</button>
      </form>
    </div>
  );
}
