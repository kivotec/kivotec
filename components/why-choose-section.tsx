"use client"

const reasons = [
  {
    number: "01",
    title: "Soluções sob medida",
    description:
      "Não vendemos 'pacote pronto'. Cada projeto é desenvolvido especificamente para resolver os desafios únicos do seu negócio.",
    highlight: true,
  },
  {
    number: "02",
    title: "Comunicação direta",
    description:
      "Você fala diretamente com os desenvolvedores que estão construindo sua solução. Sem intermediários, sem ruído.",
    highlight: false,
  },
  {
    number: "03",
    title: "Foco em resultado",
    description:
      "Não entregamos apenas código. Entregamos sistemas que geram impacto real nos resultados da sua empresa.",
    highlight: false,
  },
  {
    number: "04",
    title: "Tecnologia moderna",
    description:
      "Utilizamos as tecnologias mais atuais do mercado para garantir performance, escalabilidade e segurança.",
    highlight: false,
  },
  {
    number: "05",
    title: "Parceria de longo prazo",
    description: "Crescemos junto com você. Suporte contínuo e evolução do sistema conforme seu negócio escala.",
    highlight: true,
  },
  {
    number: "06",
    title: "Mentalidade de crescimento",
    description:
      "Somos uma startup que entende startups. Pensamos grande e entregamos soluções que acompanham sua ambição.",
    highlight: false,
  },
]

export function WhyChooseSection() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/[0.02] -skew-x-12 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-sm font-semibold text-secondary tracking-wider uppercase mb-4">
            Por que escolher a KIVOTEC
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            Tecnologia que entende de <span className="text-secondary">negócios</span>
          </h2>
        </div>

        {/* Reasons Grid - Bento-style asymmetric */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={reason.number}
              className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-1 ${
                reason.highlight
                  ? "bg-primary text-primary-foreground md:col-span-2 lg:col-span-1"
                  : "bg-card border border-border hover:shadow-xl hover:shadow-primary/5"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Number */}
              <span
                className={`inline-block text-5xl font-bold mb-6 ${
                  reason.highlight ? "text-primary-foreground/20" : "text-muted/50"
                }`}
              >
                {reason.number}
              </span>

              {/* Content */}
              <h3
                className={`text-xl font-bold mb-3 ${reason.highlight ? "text-primary-foreground" : "text-foreground"}`}
              >
                {reason.title}
              </h3>
              <p
                className={`leading-relaxed ${
                  reason.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
                }`}
              >
                {reason.description}
              </p>

              {/* Decorative corner */}
              <div
                className={`absolute top-6 right-6 w-8 h-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  reason.highlight ? "bg-primary-foreground/10" : "bg-secondary/20"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
