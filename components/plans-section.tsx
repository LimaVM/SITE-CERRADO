"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Check, Zap } from "lucide-react"

const plans = [
  {
    name: "200 Mega",
    speed: "200",
    price: "79,90",
    popular: false,
    features: [
      "Download até 200 Mbps",
      "Upload até 100 Mbps",
      "Wi-Fi de alta performance",
      "Instalação gratuita",
    ],
  },
  {
    name: "400 Mega",
    speed: "400",
    price: "99,90",
    popular: true,
    features: [
      "Download até 400 Mbps",
      "Upload até 200 Mbps",
      "Wi-Fi de alta performance",
      "Instalação gratuita",
    ],
  },
]

export function PlansSection() {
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
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="planos" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Planos
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Escolha o plano ideal para você
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Todos os planos incluem fibra óptica, instalação gratuita.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl gap-6 md:grid-cols-2">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border bg-card p-8 transition-all duration-500 ${plan.popular
                ? "border-primary shadow-[0_0_40px_rgba(99,102,241,0.12)] scale-[1.02] lg:scale-105"
                : "border-border hover:border-primary/30"
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150 + 200}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground">
                    <Zap className="h-3 w-3" />
                    Mais popular
                  </span>
                </div>
              )}

              <div className="text-center">
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-sm text-muted-foreground">R$</span>
                  <span className="text-5xl font-bold tracking-tight text-foreground">
                    {plan.price.split(",")[0]}
                  </span>
                  <span className="text-lg text-muted-foreground">,{plan.price.split(",")[1]}</span>
                  <span className="text-sm text-muted-foreground">/mes</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Até {plan.speed} Mbps de download
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="https://wa.me/5577999480050"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-11 w-full items-center justify-center rounded-lg text-sm font-medium transition-all ${plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                    : "border border-border bg-secondary/50 text-foreground hover:bg-secondary hover:border-muted-foreground/30"
                    }`}
                >
                  Assinar agora
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
