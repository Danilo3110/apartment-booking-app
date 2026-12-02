// Its own boundary, so opening an inquiry from the list shows this right away
// instead of waiting for the database.
export default function Loading() {
  return (
    <div aria-busy="true" className="grid animate-pulse gap-6">
      <span className="sr-only">Loading…</span>
      <div className="h-5 w-32 rounded bg-line" />
      <div className="h-10 w-64 rounded-xl bg-line" />
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="h-80 rounded-[18px] bg-line/70" />
        <div className="grid gap-5">
          <div className="h-48 rounded-[18px] bg-line/70" />
          <div className="h-56 rounded-[18px] bg-line/70" />
        </div>
      </div>
    </div>
  );
}
