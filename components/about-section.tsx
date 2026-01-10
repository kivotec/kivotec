"use client"

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Element */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              {/* Main Image/Visual */}
              <div className="aspect-square bg-muted rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/5" />
                {/* Abstract tech visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    {/* Central element */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center rotate-12">
                        <span className="text-primary-foreground text-3xl font-bold -rotate-12">K</span>
                      </div>
                    </div>
                    {/* Orbiting elements */}
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="absolute w-full h-full animate-spin"
                        style={{
                          animationDuration: `${20 + i * 5}s`,
                          animationDirection: i % 2 === 0 ? "normal" : "reverse",
                        }}
                      >
                        <div
                          className="absolute w-4 h-4 rounded-full bg-secondary"
                          style={{
                            top: "0%",
                            left: "50%",
                            transform: "translateX(-50%)",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-xl border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">3</p>
                    <p className="text-sm text-muted-foreground">Fundadores</p>
                  </div>
                </div>
              </div>

              {/* Age Badge */}
              <div className="absolute -top-4 -left-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                20 anos de idade
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="inline-block text-sm font-semibold text-secondary tracking-wider uppercase mb-4">
                Sobre a KIVOTEC
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
                Jovens com mentalidade de <span className="text-secondary">gigantes</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Somos <strong className="text-foreground">três jovens de 20 anos</strong> que decidiram transformar a
                forma como empresas utilizam tecnologia. Nascemos da frustração de ver negócios limitados por sistemas
                genéricos que não resolvem problemas reais.
              </p>
              <p>
                Nossa missão é clara:{" "}
                <strong className="text-foreground">criar soluções tecnológicas que realmente funcionam</strong>. Não
                vendemos software de prateleira. Mergulhamos no seu negócio, entendemos suas dores e construímos
                exatamente o que você precisa.
              </p>
              <p>
                Acreditamos que a melhor tecnologia é aquela que{" "}
                <strong className="text-foreground">desaparece para o usuário</strong> – tão intuitiva que parece
                natural. É isso que entregamos em cada projeto.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {[
                { value: "Inovação", desc: "Pensamos diferente" },
                { value: "Parceria", desc: "Crescemos juntos" },
                { value: "Qualidade", desc: "Sem atalhos" },
                { value: "Resultado", desc: "Foco no impacto" },
              ].map((item, i) => (
                <div key={i} className="text-center p-4 bg-muted/50 rounded-xl">
                  <p className="font-bold text-foreground">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
