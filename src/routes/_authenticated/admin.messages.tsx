import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/messages")({
  staticData: { sitemap: false },
  component: Messages,
});

function Messages() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["admin", "messages"],
    queryFn: async () =>
      (await supabase.from("messages").select("*").order("created_at", { ascending: false }))
        .data ?? [],
  });
  async function del(id: string) {
    if (!window.confirm("Delete this customer message?")) return;
    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (error) return void toast.error(`Could not delete message: ${error.message}`);
    toast.success("Message deleted");
    qc.invalidateQueries({ queryKey: ["admin"] });
  }
  return (
    <div>
      <h1 className="text-4xl">Messages</h1>
      <div className="mt-6 space-y-3">
        {data.map((m) => (
          <div key={m.id} className="border bg-card p-4 text-sm">
            <div className="flex justify-between gap-3">
              <p>
                <b>{m.name}</b> ·{" "}
                <a className="underline" href={`mailto:${m.email}`}>
                  {m.email}
                </a>
              </p>
              <button onClick={() => del(m.id)} className="text-xs text-destructive">
                Delete
              </button>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {new Date(m.created_at).toLocaleString("en-PK")}
            </p>
            <p className="mt-3 whitespace-pre-wrap">{m.message}</p>
          </div>
        ))}
        {!data.length && <p className="text-sm text-muted-foreground">No messages yet.</p>}
      </div>
    </div>
  );
}
