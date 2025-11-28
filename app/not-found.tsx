import Link from "next/link"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <p className="text-sm font-bold tracking-widest mb-4 text-muted-foreground">ERROR</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-8">404</h1>
          <div className="flex flex-wrap gap-4 mb-8">
            <span className="px-4 py-2 border-2 border-foreground text-sm font-bold">PAGE NOT FOUND</span>
            <span className="px-4 py-2 bg-foreground text-background text-sm font-bold">LOST?</span>
          </div>
          <p className="text-lg md:text-xl leading-relaxed max-w-2xl text-muted-foreground mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-foreground text-background font-bold text-sm tracking-wider hover:bg-accent hover:text-accent-foreground transition-all"
          >
            BACK TO HOME
          </Link>
        </div>
      </div>
    </main>
  )
}
