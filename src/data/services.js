// Conteúdo das páginas de Serviços.
// `image`: caminho de uma foto em /public/images (ex.: 'images/nr12.jpg'). null = fundo padrão.

export const services = [
  {
    slug: 'saude-ocupacional',
    title: 'Saúde Ocupacional',
    icon: 'health',
    image: 'images/saude-ocupacional.jpg',
    imagePosition: 'center 40%',
    bannerText:
      'Cuidamos da saúde dos seus colaboradores com programas e exames de acordo com a legislação vigente.',
    summary: 'PCMSO, ASO e gestão completa dos exames ocupacionais.',
    intro:
      'Cuidamos da saúde dos seus colaboradores do admissional ao demissional. Elaboramos e acompanhamos o PCMSO, organizamos a agenda de exames e mantemos os ASOs sempre em dia, garantindo que cada trabalhador esteja apto para a sua função e que a empresa cumpra a NR-07 sem preocupações.',
    items: [
      'PCMSO – Programa de Controle Médico de Saúde Ocupacional',
      'ASO – Atestado de Saúde Ocupacional',
      'Exames admissionais, periódicos, de retorno, mudança de função e demissionais',
      'Exames complementares',
      'Relatório analítico anual',
    ],
  },
  {
    slug: 'treinamentos',
    title: 'Treinamentos',
    icon: 'training',
    image: 'images/toolbox-geral.jpeg',
    bannerText:
      'Capacitação prática e teórica conforme as Normas Regulamentadoras, com certificado.',
    summary: 'Cursos e capacitações conforme as Normas Regulamentadoras.',
    intro: '',
    // A lista de treinamentos (botões) vem de src/data/trainings.js
    hasTrainings: true,
    items: [],
  },
  {
    slug: 'solucao',
    title: 'Solução',
    icon: 'solution',
    image: 'images/solucao.jpg',
    imagePosition: 'center 40%',
    bannerText:
      'Documentação técnica, laudos e assessoria para manter sua empresa em conformidade.',
    summary: 'PGR, LTCAT, PPP, laudos técnicos e auditorias.',
    intro:
      'Reunimos em um só lugar toda a documentação técnica que a sua empresa precisa: programas, laudos e avaliações elaborados por profissionais habilitados, com visitas ao local de trabalho e acompanhamento contínuo para manter tudo atualizado e em conformidade com a legislação.',
    items: [
      'PGR / GRO – Programa de Gerenciamento de Riscos',
      'LTCAT – Laudo Técnico das Condições Ambientais do Trabalho',
      'Laudos de Insalubridade e Periculosidade',
      'PPP – Perfil Profissiográfico Previdenciário',
      'Auditoria de Segurança do Trabalho',
    ],
  },
  {
    slug: 'esocial',
    title: 'eSocial',
    icon: 'esocial',
    image: 'images/e-social.jpg',
    imagePosition: 'center 35%',
    bannerText:
      'Envio e gestão dos eventos de Segurança e Saúde no Trabalho (SST) no eSocial.',
    summary: 'Envio dos eventos de SST: S-2210, S-2220 e S-2240.',
    intro:
      'Cuidamos de todo o envio dos eventos de Segurança e Saúde no Trabalho ao eSocial, dentro dos prazos e com as informações corretas. Assim a sua empresa evita multas, retrabalho e pendências, e o seu RH ganha tempo para focar no que importa.',
    items: [
      'S-2210 – Comunicação de Acidente de Trabalho (CAT)',
      'S-2220 – Monitoramento da Saúde do Trabalhador (ASO)',
      'S-2240 – Condições Ambientais do Trabalho (Agentes Nocivos)',
      'Conferência e correção de pendências',
    ],
  },
  {
    slug: 'assistente-de-pericia',
    title: 'Assistente de Perícia',
    icon: 'pericia',
    image: 'images/assistente-de-pericia.jpg',
    imagePosition: 'center 30%',
    bannerText:
      'Assistência técnica em perícias judiciais de insalubridade e periculosidade, defendendo os interesses da sua empresa no processo.',
    summary: 'Assistência técnica em perícias de insalubridade e periculosidade.',
    intro:
      'Em ações trabalhistas que discutem adicional de insalubridade (NR-15) ou de periculosidade (NR-16), atuamos como assistente técnico da sua empresa: acompanhamos a perícia, analisamos o laudo do perito judicial e apresentamos parecer técnico fundamentado.',
    items: [
      'Análise do processo e das condições do posto de trabalho',
      'Elaboração de quesitos técnicos',
      'Acompanhamento da diligência pericial',
      'Avaliações ambientais (ruído, calor, agentes químicos)',
      'Parecer técnico do assistente',
      'Impugnação e manifestação sobre o laudo pericial',
    ],
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
