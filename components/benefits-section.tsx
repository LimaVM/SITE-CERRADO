"use client"

import { useEffect, useRef, useState } from "react"
import { Wifi, Gauge, Headphones, Cable } from "lucide-react"

const benefits = [
  {
    icon: Wifi,
    title: "Internet estável",
    description:
      "Conexão sólida 24 horas por dia, sem quedas ou oscilações. Tecnologia de ponta para manter você sempre conectado.",
  },
  {
    icon: Gauge,
    title: "Baixa latência",
    description:
      "Ideal para jogos online, videoconferências e streaming. Resposta instantânea para tudo que você faz.",
  },
  {
    icon: Headphones,
    title: "Suporte rápido",
    description:
      "Equipe técnica disponível via WhatsApp, telefone e chat. Resolução ágil para qualquer problema.",
  },
  {
    icon: Cable,
    title: "Fibra óptica",
    description:
      "Infraestrutura 100% fibra óptica até a sua casa. Velocidade real, sem compartilhamento de banda.",
  },
]

export function BenefitsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="beneficios"
      ref={sectionRef}
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Por que escolher a Cerrado Telecom
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Tecnologia que transforma sua experiência
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Cada detalhe pensado para entregar a melhor conexão possível.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.title}
                className={`group relative rounded-xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.08)] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                style={{ transitionDelay: `${i * 100 + 200}ms` }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
