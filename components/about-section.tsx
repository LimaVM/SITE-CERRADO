"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Cpu, Users } from "lucide-react"

export function AboutSection() {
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
    <section id="sobre" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`grid gap-12 lg:grid-cols-2 lg:gap-16 items-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Sobre a Cerrado Telecom
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Conectando o futuro, uma fibra por vez
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              A Cerrado Telecom nasceu com a missão de democratizar o acesso à internet de alta velocidade.
              Com infraestrutura própria de fibra óptica e uma equipe apaixonada por tecnologia,
              levamos conexão de qualidade para milhares de lares e empresas.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Nosso compromisso é com a transparência, inovação e atendimento humanizado.
              Cada cliente é único e merece uma experiência de internet excepcional.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-1">
            {[
              {
                icon: Shield,
                title: "Infraestrutura própria",
                description: "Rede 100% fibra óptica com redundância e monitoramento em tempo real.",
              },
              {
                icon: Cpu,
                title: "Tecnologia de ponta",
                description: "Equipamentos de última geração para garantir a melhor performance.",
              },
              {
                icon: Users,
                title: "Equipe especializada",
                description: "Profissionais certificados e treinados para oferecer o melhor suporte.",
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className={`flex gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-500 hover:border-primary/30 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${i * 100 + 300}ms` }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
