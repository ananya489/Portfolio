export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border px-2 py-1 font-mono text-[11px] text-muted hair">{children}</span>
  );
}
