// Dados gerais da empresa — troque aqui e o site inteiro atualiza.
// Tudo que está entre colchetes ou com 0000 é provisório.

export const site = {
  name: 'Kairós Prev',
  tagline: 'Segurança do Trabalho',
  phone: '(11) 97024-5514',
  // Somente números, com DDI 55 + DDD. Ex.: 5511999999999
  whatsapp: '5511970245514',
  // Mensagem que aparece no balão ao passar o mouse no botão do WhatsApp
  whatsappGreeting: 'Kairós Prev agradece seu contato. Como podemos te ajudar?',
  // Texto que já vem escrito para o visitante enviar ao abrir o WhatsApp
  whatsappMessage: 'Olá! Vim pelo site e gostaria de mais informações.',
  email: 'thiagocdo2016@gmail.com',
  // A empresa não tem endereço fixo: vai até o cliente
  serviceArea: 'Baixada Santista, São Paulo e região',
  social: {
    google: '#',
  },
}

export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

// Botão "Solicitar orçamento" do topo do site
export const quoteLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site e gostaria de solicitar um orçamento.',
)}`
