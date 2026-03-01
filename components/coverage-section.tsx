"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { MapPin, Search, CheckCircle2, XCircle } from "lucide-react"

export function CoverageSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [cep, setCep] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "available" | "unavailable">("idle")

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

  const formatCep = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8)
    if (digits.length > 5) {
      return `${digits.slice(0, 5)}-${digits.slice(5)}`
    }
    return digits
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const digits = cep.replace(/\D/g, "")
    if (digits.length < 8) return

    setStatus("loading")
    setTimeout(() => {
      setStatus(Math.random() > 0.3 ? "available" : "unavailable")
    }, 1500)
  }

  return (
    <section id="cobertura" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl rounded-2xl border border-border bg-card p-8 sm:p-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
              Verifique a cobertura
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Digite seu CEP e descubra se a Cerrado Telecom já está disponível na sua região.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="00000-000"
                value={cep}
                onChange={(e) => {
                  setCep(formatCep(e.target.value))
                  setStatus("idle")
                }}
                className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              type="submit"
              disabled={cep.replace(/\D/g, "").length < 8 || status === "loading"}
              className="h-11 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
            >
              {status === "loading" ? "Verificando..." : "Consultar"}
            </button>
          </form>

          {status === "available" && (
            <div className="mt-6 animate-fade-in flex items-center gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-medium text-emerald-400">Cobertura disponível!</p>
                <p className="mt-0.5 text-xs text-emerald-400/70">
                  Boa notícia! Temos cobertura no seu endereço. Escolha seu plano e conecte-se.
                </p>
              </div>
            </div>
          )}

          {status === "unavailable" && (
            <div className="mt-6 animate-fade-in flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4">
              <XCircle className="h-5 w-5 shrink-0 text-destructive" />
              <div>
                <p className="text-sm font-medium text-destructive">Ainda sem cobertura</p>
                <p className="mt-0.5 text-xs text-destructive/70">
                  Infelizmente ainda não temos cobertura na sua região. Cadastre-se para ser avisado quando chegarmos.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
