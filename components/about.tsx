import { Shield, Terminal, Lock, Cloud } from "lucide-react"

const skills = [
  { icon: Shield, label: "Security", description: "Penetration testing, vulnerability assessment, security audits" },
  { icon: Terminal, label: "DevOps", description: "CI/CD, Infrastructure as Code, Kubernetes, Docker" },
  { icon: Lock, label: "Web3", description: "Smart contract security, DeFi protocols, blockchain infrastructure" },
  { icon: Cloud, label: "Cloud", description: "AWS, GCP, Azure, multi-cloud architecture" },
]

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 border-b-4 border-foreground">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">ABOUT_</h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                I&apos;m a DevSecOps Engineer with over 8 years of experience in building and securing infrastructure.
                My journey into Web3 started 4+ years ago, where I discovered my passion for blockchain security.
              </p>
              <p className="leading-relaxed">
                I specialize in integrating security into every stage of the development lifecycle, from code review to
                production deployment. My approach combines automation with deep security expertise.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.label}
                className="p-4 border-2 border-foreground hover:bg-foreground hover:text-background transition-all group"
              >
                <skill.icon className="w-8 h-8 mb-3" />
                <h3 className="font-bold tracking-tight mb-2">{skill.label}</h3>
                <p className="text-xs text-muted-foreground group-hover:text-background/70">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
