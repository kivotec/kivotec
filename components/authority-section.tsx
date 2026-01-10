"use client"

import { getWhatsAppUrl } from "@/lib/whatsapp"

export function AuthoritySection() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="authority-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#authority-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-sm font-semibold text-secondary tracking-wider uppercase mb-4">
              Nossa Filosofia
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8 text-balance">
              Tecnologia não é custo.{" "}
              <span className="text-secondary">É o que separa empresas que crescem das que ficam para trás.</span>
            </h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-6">
              Empresas que investem em estrutura crescem. Empresas que improvisam, estagnam. Não desenvolvemos sistemas
              por desenvolver. Criamos ferramentas que resolvem problemas reais de negócio.
            </p>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-10">
              Cada projeto é tratado como parceria estratégica. Entendemos seu negócio, mapeamos os gargalos e
              construímos a solução que vai fazer diferença no seu resultado.
            </p>

            <a
              href={getWhatsAppUrl("specialist")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-full text-base font-semibold hover:scale-105 hover:bg-accent-hover transition-all duration-300 shadow-xl shadow-accent/30 group"
            >
              Falar com um especialista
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

          {/* Stats/Proof */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: "+30", label: "Projetos entregues", sublabel: "com resultados comprovados" },
              { value: "100%", label: "Entregas no prazo", sublabel: "compromisso com deadline" },
              { value: "24h", label: "Tempo de resposta", sublabel: "suporte ativo e presente" },
              { value: "3", label: "Fundadores dedicados", sublabel: "foco total no cliente" },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-6 bg-primary-foreground/5 rounded-2xl border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors duration-300"
              >
                <p className="text-4xl font-bold text-secondary mb-2">{stat.value}</p>
                <p className="font-semibold text-primary-foreground">{stat.label}</p>
                <p className="text-sm text-primary-foreground/60">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
