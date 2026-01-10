"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { getWhatsAppUrl } from "@/lib/whatsapp"

const services = [
  {
    id: "sistemas",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
    title: "Sistemas Web Sob Medida",
    description: "Soluções que se adaptam à realidade do seu negócio, não o contrário. Controle total da sua operação.",
    features: ["Dashboards inteligentes", "Gestão de processos", "Relatórios automatizados"],
    cta: "custom",
  },
  {
    id: "automacoes",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"
        />
      </svg>
    ),
    title: "Automações de Processos",
    description: "Elimine tarefas manuais repetitivas. Ganhe horas de produtividade toda semana.",
    features: ["Fluxos automatizados", "Integrações inteligentes", "Alertas em tempo real"],
    cta: "automate",
  },
  {
    id: "sites",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m0 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
        />
      </svg>
    ),
    title: "Sites Profissionais",
    description: "Presença digital que converte visitantes em clientes. Design premium e alta performance.",
    features: ["Design premium", "SEO otimizado", "Alta performance"],
    cta: "modernize",
  },
  {
    id: "integracoes",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
        />
      </svg>
    ),
    title: "Integrações e APIs",
    description:
      "Conectamos seus sistemas e dados. Fluxo perfeito de informações entre ferramentas. Implementamos IA quando necessário.",
    features: ["APIs customizadas", "Inteligência Artificial", "Sincronização de dados"],
    cta: "organize",
  },
]

export function ServicesSection() {
  const [activeService, setActiveService] = useState("sistemas")

  return (
    <section id="servicos" className="py-24 lg:py-36 relative">
      <div className="absolute inset-0 bg-muted/20 -skew-y-1 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="max-w-2xl mb-14 lg:mb-20">
          <span className="inline-block text-sm font-semibold text-secondary tracking-wider uppercase mb-4">
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-foreground leading-[1.12] tracking-tight">
            Soluções digitais que <span className="text-secondary">geram resultados</span>
          </h2>
        </div>

        {/* Services Grid - Asymmetric Layout */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Service Navigation */}
          <div className="lg:col-span-4 space-y-3">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={cn(
                  "w-full p-5 lg:p-6 rounded-2xl text-left transition-all duration-400 group",
                  activeService === service.id
                    ? "bg-card card-organic border border-border"
                    : "bg-transparent hover:bg-card/50 border border-transparent",
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "p-3 rounded-xl transition-all duration-300",
                      activeService === service.id
                        ? "bg-secondary text-secondary-foreground scale-110"
                        : "bg-muted text-muted-foreground group-hover:bg-secondary/20 group-hover:text-secondary",
                    )}
                  >
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3
                      className={cn(
                        "font-semibold text-lg transition-colors duration-300",
                        activeService === service.id ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {service.title}
                    </h3>
                    {activeService === service.id && (
                      <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed animate-slide-up-fade">
                        {service.description}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Service Detail Card */}
          <div className="lg:col-span-8">
            {services.map((service) => (
              <div
                key={service.id}
                className={cn(
                  "transition-all duration-500",
                  activeService === service.id ? "opacity-100 translate-y-0" : "hidden opacity-0 translate-y-4",
                )}
              >
                <div className="bg-card rounded-[1.75rem] p-8 lg:p-12 card-organic border border-border">
                  <div className="flex items-start gap-5 mb-9">
                    <div className="p-4 rounded-2xl bg-secondary/10 text-secondary">{service.icon}</div>
                    <div className="pt-1">
                      <h3 className="text-2xl font-bold text-foreground tracking-tight">{service.title}</h3>
                      <p className="text-muted-foreground mt-2 leading-relaxed">{service.description}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-3 lg:gap-4 mb-10">
                    {service.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl hover:bg-muted/70 transition-colors duration-300"
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                        <span className="text-sm font-medium text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={getWhatsAppUrl(service.cta as keyof typeof import("@/lib/whatsapp").WHATSAPP_MESSAGES)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-accent text-accent-foreground rounded-xl text-sm font-semibold shadow-lg shadow-accent/20 group"
                  >
                    Quero saber mais
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
