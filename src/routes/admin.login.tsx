import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { btn } from "@/components/site";

export const Route = createFileRoute("/admin/login")({
  staticData: { sitemap: false },
  head: () => ({ meta: [{ title: "Admin sign in" }, { name: "robots", content: "noindex" }] }),
  component: AdminLogin,
});

const field =
  "w-full border-b border-foreground/40 bg-transparent py-3 text-sm outline-none focus:border-accent";

function AdminLogin() {
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return void toast.error(error.message);
    navigate({ to: "/admin" });
  }

  return (
    <div className="mx-auto max-w-sm px-5 py-24">
      <p className="eyebrow text-muted-foreground">Store administration</p>
      <h1 className="mt-2 text-5xl">Admin sign in</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <input
          name="email"
          type="email"
          required
          maxLength={255}
          placeholder="Email"
          className={field}
        />
        <input
          name="password"
          type="password"
          required
          minLength={8}
          maxLength={128}
          placeholder="Password"
          className={field}
        />
        <button disabled={busy} className={`${btn} w-full`}>
          {busy ? "Please wait…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
