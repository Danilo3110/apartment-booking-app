// Shown while a page checks the session and loads from the database. It's also the
// <Suspense> boundary that Cache Components needs around anything read per request.
export default function Loading() {
  return (
    <div aria-busy="true" className="grid animate-pulse gap-6">
      <span className="sr-only">Loading…</span>
      <div className="h-10 w-56 rounded-xl bg-line" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-24 rounded-[18px] bg-line/70" />
        ))}
      </div>
      <div className="h-72 rounded-[18px] bg-line/70" />
    </div>
  );
}
