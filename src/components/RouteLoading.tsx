function RouteLoading() {
  return (
    <div role="status" aria-label="Səhifə yüklənir" className="mx-auto min-h-[70svh] w-full max-w-7xl px-5 py-10 sm:px-8">
      <span className="sr-only">Səhifə yüklənir...</span>
      <div aria-hidden="true" className="space-y-8 motion-safe:animate-pulse">
        <div className="mx-auto h-10 w-48 rounded-full bg-white/10" />
        <div className="mx-auto h-4 w-2/3 max-w-lg rounded-full bg-white/5" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/3">
              <div className="aspect-[4/3] bg-white/5" />
              <div className="space-y-4 p-6">
                <div className="h-5 w-3/4 rounded-full bg-white/10" />
                <div className="h-3 w-full rounded-full bg-white/5" />
                <div className="h-3 w-2/3 rounded-full bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RouteLoading
