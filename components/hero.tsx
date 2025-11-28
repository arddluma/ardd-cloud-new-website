export function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b-4 border-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <p className="text-sm font-bold tracking-widest mb-4 text-muted-foreground">DEVSECOPS ENGINEER</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-8">ARDIAN</h1>
          <div className="flex flex-wrap gap-4 mb-8">
            <span className="px-4 py-2 border-2 border-foreground text-sm font-bold">8+ YEARS EXP</span>
            <span className="px-4 py-2 border-2 border-foreground text-sm font-bold">WEB3 4+ YEARS</span>
            <span className="px-4 py-2 bg-foreground text-background text-sm font-bold">SECURITY</span>
          </div>
          <p className="text-lg md:text-xl leading-relaxed max-w-2xl text-muted-foreground">
            Building secure infrastructure and protecting digital assets. Passionate about DevSecOps practices and Web3
            security.
          </p>
        </div>
      </div>
    </section>
  )
}
