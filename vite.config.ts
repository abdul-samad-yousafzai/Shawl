import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const supabaseUrl =
    env["VITE_SUPABASE_URL"] || env["SUPABASE_URL"] || env["NEXT_PUBLIC_SUPABASE_URL"] || "";
  const supabasePublishableKey =
    env["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
    env["SUPABASE_PUBLISHABLE_KEY"] ||
    env["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"] ||
    "";
  const nitroPreset = process.env["VERCEL"] ? "vercel" : "node-server";

  if (!process.env["SUPABASE_URL"] && supabaseUrl) process.env["SUPABASE_URL"] = supabaseUrl;
  if (!process.env["SUPABASE_PUBLISHABLE_KEY"] && supabasePublishableKey)
    process.env["SUPABASE_PUBLISHABLE_KEY"] = supabasePublishableKey;

  return {
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(supabaseUrl),
      "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(supabasePublishableKey),
    },
    plugins: [
      tanstackStart({ server: { entry: "server" } }),
      nitro({ preset: nitroPreset, noExternals: ["tslib"] }),
      viteReact(),
      tailwindcss(),
    ],
    resolve: { tsconfigPaths: true },
    optimizeDeps: { include: ["sonner", "lucide-react"] },
  };
});
