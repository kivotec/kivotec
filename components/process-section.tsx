"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { getWhatsAppUrl } from "@/lib/whatsapp"

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    subtitle: "do negócio",
    description: "Entendemos profundamente seus processos, dores e objetivos para criar a solução ideal.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Planejamento",
    subtitle: "da solução",
    description: "Desenhamos a arquitetura técnica e definimos o roadmap de entrega junto com você.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Design",
    subtitle: "da experiência",
    description: "Criamos interfaces intuitivas que seus usuários vão amar usar no dia a dia.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
        />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Desenvolvimento",
    subtitle: "ágil",
    description: "Construímos com sprints curtos, entregas frequentes e feedback constante.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
        />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Entrega",
    subtitle: "+ Suporte contínuo",
    description: "Lançamos sua solução e permanecemos ao seu lado para evolução e suporte.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
        />
      </svg>
    ),
  },
]

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="processo" className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-sm font-semibold text-secondary tracking-wider uppercase mb-4">
            Nosso Processo
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance text-foreground">
            Do diagnóstico à entrega, <span className="text-secondary">transparência total</span>
          </h2>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative group" onMouseEnter={() => setActiveStep(index)}>
                {/* Step Card */}
                <div
                  className={cn(
                    "relative p-6 rounded-2xl transition-all duration-500 cursor-pointer h-full bg-card border border-border",
                    activeStep === index
                      ? "shadow-xl scale-105 border-secondary/50"
                      : "hover:shadow-lg hover:border-secondary/30",
                  )}
                >
                  {/* Number Circle */}
                  <div
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center mb-6 transition-all duration-300 mx-auto lg:mx-0",
                      activeStep === index
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {step.icon}
                  </div>

                  {/* Step Number */}
                  <span className="text-xs font-mono text-muted-foreground mb-2 block">{step.number}</span>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-foreground mb-1">{step.title}</h3>
                  <p className="text-sm text-secondary font-medium mb-3">{step.subtitle}</p>
                  <p
                    className={cn(
                      "text-sm leading-relaxed transition-all duration-300 text-muted-foreground",
                      activeStep === index ? "max-h-40 opacity-100" : "max-h-0 lg:max-h-40 opacity-0 lg:opacity-100",
                    )}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Connector Dot - Desktop */}
                <div
                  className={cn(
                    "hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all duration-300 z-10",
                    activeStep === index ? "bg-secondary scale-150" : "bg-border",
                  )}
                  style={{ top: "calc(50% - 50px)" }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-8">
            Você acompanha cada etapa.{" "}
            <span className="text-foreground font-semibold">Nada é feito sem alinhamento.</span>
          </p>
          <a
            href={getWhatsAppUrl("start")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-full text-base font-semibold hover:scale-105 hover:bg-accent-hover transition-all duration-300 shadow-xl shadow-accent/30 group"
          >
            Quero começar meu projeto
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
