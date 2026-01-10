"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    id: 1,
    content:
      "A KIVOTEC transformou completamente nossa operação. O sistema que desenvolveram nos economiza mais de 20 horas por semana em tarefas manuais.",
    author: "Carlos M.",
    role: "CEO",
    company: "TechStart Ltda",
  },
  {
    id: 2,
    content:
      "Diferente de outras empresas, eles realmente ouviram nossas necessidades. O resultado foi um sistema que parece ter sido feito por alguém que trabalha aqui.",
    author: "Ana S.",
    role: "Diretora de Operações",
    company: "Inova Corp",
  },
  {
    id: 3,
    content:
      "O suporte deles é incrível. Qualquer ajuste que precisamos, a equipe resolve rapidamente. É uma parceria de verdade.",
    author: "Roberto F.",
    role: "Gerente de TI",
    company: "Grupo Conexão",
  },
]

export function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <section className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-border/20 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary tracking-wider uppercase mb-4">
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            O que nossos clientes <span className="text-secondary">dizem</span>
          </h2>
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={cn(
                  "transition-all duration-500",
                  activeTestimonial === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none",
                )}
              >
                <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-xl border border-border text-center">
                  {/* Quote Icon */}
                  <div className="w-12 h-12 mx-auto mb-8 rounded-full bg-secondary/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Content */}
                  <p className="text-xl lg:text-2xl text-foreground leading-relaxed mb-8 text-balance">
                    {`"${testimonial.content}"`}
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-lg font-bold text-muted-foreground">{testimonial.author.charAt(0)}</span>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role} · {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={cn(
                  "transition-all duration-300",
                  activeTestimonial === index
                    ? "w-8 h-3 bg-secondary rounded-full"
                    : "w-3 h-3 bg-muted-foreground/30 rounded-full hover:bg-muted-foreground/50",
                )}
                aria-label={`Ver depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
