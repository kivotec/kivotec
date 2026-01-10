"use client"

import { useEffect, useRef, useState } from "react"
import { KivotecSymbol } from "@/components/kivotec-logo"
import { getWhatsAppUrl } from "@/lib/whatsapp"

function GrowthChart() {
  const [isVisible, setIsVisible] = useState(false)
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (chartRef.current) {
      observer.observe(chartRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const data = [
    { month: "Jan", value: 20 },
    { month: "Fev", value: 35 },
    { month: "Mar", value: 30 },
    { month: "Abr", value: 50 },
    { month: "Mai", value: 45 },
    { month: "Jun", value: 65 },
    { month: "Jul", value: 70 },
    { month: "Ago", value: 85 },
    { month: "Set", value: 80 },
    { month: "Out", value: 95 },
    { month: "Nov", value: 90 },
    { month: "Dez", value: 100 },
  ]

  return (
    <div ref={chartRef} className="relative h-48 bg-muted/30 dark:bg-muted/20 rounded-2xl p-5 overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-5 flex flex-col justify-between">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border-t border-border/30 w-full" />
        ))}
      </div>

      {/* Chart area */}
      <svg
        className="absolute inset-5 w-[calc(100%-2.5rem)] h-[calc(100%-2.5rem)]"
        viewBox="0 0 400 150"
        preserveAspectRatio="none"
      >
        {/* Gradient fill */}
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(124, 58, 237)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(124, 58, 237)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Area fill */}
        <path
          d={`M 0 150 ${data.map((d, i) => `L ${(i / (data.length - 1)) * 400} ${150 - d.value * 1.4}`).join(" ")} L 400 150 Z`}
          fill="url(#chartGradient)"
          className={`transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
        />

        {/* Line */}
        <path
          d={`M ${data.map((d, i) => `${(i / (data.length - 1)) * 400} ${150 - d.value * 1.4}`).join(" L ")}`}
          fill="none"
          stroke="rgb(124, 58, 237)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-all duration-[2000ms] ease-out`}
          style={{
            strokeDasharray: 1000,
            strokeDashoffset: isVisible ? 0 : 1000,
          }}
        />

        {/* Data points */}
        {data.map((d, i) => (
          <circle
            key={i}
            cx={(i / (data.length - 1)) * 400}
            cy={150 - d.value * 1.4}
            r="4"
            fill="rgb(124, 58, 237)"
            className={`transition-all duration-500`}
            style={{
              opacity: isVisible ? 1 : 0,
              transitionDelay: `${i * 100 + 500}ms`,
            }}
          />
        ))}
      </svg>

      {/* Growth indicator */}
      <div
        className={`absolute top-5 right-5 px-3 py-1.5 bg-secondary/20 rounded-full flex items-center gap-2 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
        style={{ transitionDelay: "1500ms" }}
      >
        <svg className="w-4 h-4 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
        <span className="text-sm font-semibold text-secondary">+127%</span>
      </div>

      {/* Month labels */}
      <div className="absolute bottom-1 left-5 right-5 flex justify-between text-xs text-muted-foreground">
        {["Jan", "Abr", "Jul", "Out"].map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>
    </div>
  )
}

export function HeroSection() {
  const mockupRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!mockupRef.current) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX / innerWidth - 0.5) * 12
      const y = (clientY / innerHeight - 0.5) * 12
      mockupRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-border/20 rounded-full opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-border/10 rounded-full opacity-20" />

        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] -translate-y-1/2 translate-x-1/4">
          <KivotecSymbol opacity={0.03} className="w-full h-full" />
        </div>

        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="10" y1="90" x2="50" y2="30" stroke="currentColor" strokeWidth="0.2" className="text-secondary" />
          <line x1="20" y1="90" x2="60" y2="25" stroke="currentColor" strokeWidth="0.2" className="text-secondary" />
          <line x1="30" y1="90" x2="70" y2="20" stroke="currentColor" strokeWidth="0.2" className="text-secondary" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="lg:col-span-6 lg:col-start-1 space-y-7 relative z-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse-soft" />
              <span className="text-sm font-medium text-secondary tracking-wide">
                Sistemas web sob medida para empresas
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold leading-[1.08] tracking-tight text-foreground">
              Sistemas inteligentes para empresas que querem{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-secondary">crescer.</span>
                <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path
                    d="M2 8c40-6 80-4 120 0s80 4 76 0"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="text-secondary/30"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-[1.75] max-w-xl">
              A KIVOTEC desenvolve sistemas web sob medida que organizam sua operação, automatizam processos repetitivos
              e dão a você o controle que sua empresa precisa para escalar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={getWhatsAppUrl("scale")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-accent text-accent-foreground rounded-2xl text-base font-semibold shadow-xl shadow-accent/25 group"
              >
                Quero escalar meu negócio
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href={getWhatsAppUrl("specialist")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-foreground rounded-2xl text-base font-semibold hover:bg-muted/80 transition-all duration-300 border-2 border-border hover:border-border/80"
              >
                Falar com especialista
              </a>
            </div>

            <div className="flex items-center gap-5 pt-10 border-t border-border/40">
              <div className="flex -space-x-2.5">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-muted border-2 border-card flex items-center justify-center"
                  >
                    <span className="text-xs font-semibold text-muted-foreground">{i}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-snug">
                <span className="text-foreground font-semibold">+30 projetos</span> entregues com resultados reais
              </p>
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className="lg:col-span-6 lg:col-start-7 relative">
            <div
              ref={mockupRef}
              className="relative transition-transform duration-150 ease-out"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative bg-card rounded-[1.75rem] card-organic border border-border overflow-hidden">
                <div className="flex items-center gap-2 p-4 border-b border-border bg-muted/30">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive/60" />
                    <div className="w-3 h-3 rounded-full bg-accent/60" />
                    <div className="w-3 h-3 rounded-full bg-secondary/60" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                      dashboard.sua-empresa.app
                    </div>
                  </div>
                </div>

                <div className="p-6 lg:p-7 space-y-6">
                  <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
                    {[
                      { label: "Faturamento mensal", value: "R$ 124.5k", change: "+12%", fullWidth: true },
                      { label: "Clientes", value: "2.847", change: "+8%", fullWidth: false },
                      { label: "Conversão", value: "4.2%", change: "+2%", fullWidth: false },
                    ].map((stat, i) => (
                      <div
                        key={i}
                        className={`p-4 bg-muted/50 rounded-xl hover:bg-muted/70 transition-colors duration-300 ${stat.fullWidth ? "xs:col-span-2 md:col-span-1" : ""}`}
                      >
                        <p className="text-xs text-muted-foreground px-[11px] pl-0 pr-2.5">{stat.label}</p>
                        <p className="text-lg font-bold text-foreground mt-1">{stat.value}</p>
                        <span className="text-xs text-secondary font-medium">{stat.change}</span>
                      </div>
                    ))}
                  </div>

                  <GrowthChart />

                  <div className="space-y-3">
                    {[
                      { title: "Novo pedido feito", time: "há 2 min" },
                      { title: "Automação executada", time: "há 5 min" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors duration-300"
                      >
                        <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center">
                          <div className="w-2 h-2 bg-secondary rounded-full" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -top-5 -right-5 w-24 h-24 bg-secondary/10 rounded-2xl border border-secondary/20 flex items-center justify-center animate-float backdrop-blur-sm">
                <svg className="w-10 h-10 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              <div
                className="absolute -bottom-5 -left-5 px-5 py-4 bg-card rounded-2xl shadow-lg border border-border animate-float backdrop-blur-sm"
                style={{ animationDelay: "2s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-accent/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Automação ativa</p>
                    <p className="text-xs text-muted-foreground">52 pedidos/dia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
