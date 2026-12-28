export function RouteFallback() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center px-4 py-16 text-sm text-charcoal/70"
      role="status"
      aria-live="polite"
    >
      Loading page...
    </div>
  );
}
