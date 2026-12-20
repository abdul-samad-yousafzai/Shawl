import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  Palette,
  PanelTop,
  CreditCard,
  ShoppingCart,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSettings } from "@/lib/settings";

export const Route = createFileRoute("/_authenticated/admin")({
  staticData: { sitemap: false },
  beforeLoad: async ({ context }) => {
    const { data } = await supabase.rpc("has_role", { _user_id: context.user.id, _role: "admin" });
    return { isAdmin: !!data };
  },
  head: () => ({ meta: [{ title: "Admin" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/appearance", label: "Appearance", icon: Palette },
  { to: "/admin/storefront", label: "Storefront", icon: PanelTop },
  { to: "/admin/payments", label: "Payment Settings", icon: CreditCard },
] as const;

function AdminLayout() {
  const { isAdmin, user } = Route.useRouteContext();
  const settings = useSettings();
  const qc = useQueryClient();
  const navigate = useNavigate();
  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/admin/login", replace: true });
  }
  if (!isAdmin)
    return (
      <div className="mx-auto max-w-md px-5 py-32 text-center">
        <h1 className="text-4xl">No admin access</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          You're signed in as {user.email}, which isn't an admin account.
        </p>
        <button onClick={signOut} className="mt-6 text-sm underline">
          Sign out
        </button>
      </div>
    );
  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_1fr]">
      <aside className="border-b bg-primary text-primary-foreground md:min-h-screen md:border-b-0">
        <div className="p-5">
          <Link to="/" className="font-display text-2xl tracking-[0.2em]">
            {settings.branding.name}
          </Link>
          <p className="eyebrow mt-1 opacity-60">Admin</p>
        </div>
        <div className="color-line" />
        <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: "exact" in l }}
              activeProps={{ className: "bg-primary-foreground/15" }}
              className="flex shrink-0 items-center gap-3 rounded-sm px-3 py-2 text-sm hover:bg-primary-foreground/10"
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </Link>
          ))}
          <button
            onClick={signOut}
            className="flex shrink-0 items-center gap-3 px-3 py-2 text-sm opacity-70 hover:opacity-100 md:mt-6"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </nav>
      </aside>
      <main className="min-w-0 p-5 md:p-10">
        <Outlet />
      </main>
    </div>
  );
}
