// WhatsApp CTA utility for KIVOTEC
// All CTAs redirect to WhatsApp with personalized messages

export const WHATSAPP_NUMBER = "5511930268284"

export const WHATSAPP_MESSAGES = {
  specialist:
    "Olá, quero falar com um especialista da KIVOTEC sobre como automatizar minha empresa e melhorar meus processos.",
  automate:
    "Olá, quero automatizar os processos da minha empresa com a KIVOTEC e entender como um sistema sob medida pode me ajudar.",
  scale: "Olá, quero escalar meu negócio e estou buscando uma solução em sistema web sob medida com a KIVOTEC.",
  custom:
    "Olá, tenho interesse em desenvolver um sistema sob medida com a KIVOTEC para organizar e profissionalizar minha empresa.",
  organize: "Olá, minha empresa precisa de mais organização e controle de processos. Gostaria de falar com a KIVOTEC.",
  solutions: "Olá, gostaria de conhecer as soluções da KIVOTEC e entender qual faz mais sentido para meu negócio.",
  modernize:
    "Olá, quero modernizar meu negócio com tecnologia e sistemas inteligentes. Gostaria de falar com a KIVOTEC.",
  start: "Olá, quero iniciar um projeto com a KIVOTEC para desenvolver um sistema web para minha empresa.",
  serious: "Olá, quero levar minha empresa a sério e busco um sistema profissional com a KIVOTEC.",
  realSystem: "Olá, quero sair do improviso e ter um sistema de verdade com a KIVOTEC.",
  wantThis: "Olá, quero isso para minha empresa. Gostaria de falar com a KIVOTEC sobre um sistema inteligente.",
  general: "Olá, gostaria de falar com a KIVOTEC sobre um projeto para minha empresa.",
} as const

export function getWhatsAppUrl(messageKey: keyof typeof WHATSAPP_MESSAGES): string {
  const message = encodeURIComponent(WHATSAPP_MESSAGES[messageKey])
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
}
