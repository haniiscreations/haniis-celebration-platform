export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]" aria-label="Loading…" role="status">
      <div className="flex flex-col items-center gap-4">
        {/* Animated Haniis-branded spinner */}
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-4 border-haniis-100" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-haniis-600 animate-spin" />
        </div>
        <p className="text-sm text-text-muted">Loading…</p>
      </div>
    </div>
  );
}
