"use client"

import { getWhatsAppUrl } from "@/lib/whatsapp"

const painPoints = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    text: "Perda de tempo com tarefas manuais e repetitivas",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
        />
      </svg>
    ),
    text: "Erros frequentes por falta de sistema integrado",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605"
        />
      </svg>
    ),
    text: "Falta de visibilidade e controle sobre a operação",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
        />
      </svg>
    ),
    text: "Dificuldade para crescer sem aumentar os problemas",
  },
]

export function PainSolutionSection() {
  return (
    <section className="pt-28 pb-24 lg:pt-36 lg:pb-32 relative overflow-hidden section-divider">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-14 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-foreground leading-[1.15] tracking-tight mb-5">
            Sua empresa ainda depende de planilhas, WhatsApp e{" "}
            <span className="text-destructive">processos manuais</span>?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Esses são os sintomas de uma operação que não está pronta para crescer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 lg:gap-5 mb-16 lg:mb-20">
          {painPoints.map((pain, index) => (
            <div
              key={index}
              className="p-6 lg:p-7 bg-destructive/5 border border-destructive/15 rounded-2xl hover:bg-destructive/8 transition-all duration-300 group"
            >
              <div className="flex items-start gap-5">
                <div className="w-13 h-13 rounded-xl bg-destructive/15 text-destructive flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                  {pain.icon}
                </div>
                <p className="font-medium text-foreground text-[1.0625rem] leading-relaxed pt-1">{pain.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Solution Statement */}
        <div className="relative bg-card rounded-[2rem] p-8 lg:p-14 border border-border card-organic">
          <div className="absolute inset-0 bg-secondary/[0.03] rounded-[2rem]" />
          <div className="relative text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-7 rounded-2xl bg-secondary flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-5 leading-tight tracking-tight">
              A KIVOTEC transforma caos em{" "}
              <span className="text-secondary">sistemas organizados, automáticos e escaláveis.</span>
            </h3>
            <p className="text-muted-foreground mb-9 leading-relaxed text-lg">
              Chega de improvisar. Tenha controle total da sua operação com tecnologia feita sob medida para o seu
              negócio crescer.
            </p>
            <a
              href={getWhatsAppUrl("organize")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2.5 px-9 py-4 bg-accent text-accent-foreground rounded-2xl text-base font-semibold shadow-xl shadow-accent/25 group"
            >
              Quero organizar minha empresa
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
