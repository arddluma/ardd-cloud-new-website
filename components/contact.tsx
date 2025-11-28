import { Mail, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 border-b-4 border-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">CONTACT_</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Interested in working together? Have a security concern? Or just want to talk about DevSecOps and Web3? Drop
            me a line.
          </p>

          <div className="space-y-4">
            <Link
              href="mailto:me@ardd.cloud"
              className="flex items-center gap-4 p-4 border-2 border-foreground hover:bg-foreground hover:text-background transition-all group"
            >
              <Mail className="w-6 h-6" />
              <div className="flex-1">
                <p className="text-xs font-bold tracking-wider text-muted-foreground group-hover:text-background/70 mb-1">
                  EMAIL
                </p>
                <p className="font-bold">me@ardd.cloud</p>
              </div>
              <ArrowUpRight className="w-5 h-5" />
            </Link>

            <div className="grid grid-cols-2 gap-4">
              <Link
                href="https://github.com/ardian"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border-2 border-foreground hover:bg-foreground hover:text-background transition-all text-center font-bold tracking-wider"
              >
                GITHUB
              </Link>
              <Link
                href="https://linkedin.com/in/ardian"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border-2 border-foreground hover:bg-foreground hover:text-background transition-all text-center font-bold tracking-wider"
              >
                LINKEDIN
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
