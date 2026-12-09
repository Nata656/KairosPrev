// Treinamentos — cada item vira um botão na página "Treinamentos"
// e ganha uma página própria em /servicos/treinamentos/<slug>.
//
// `image`: foto do banner, dentro de /public (ex.: 'images/nr-35.jpg').
//          null = fundo verde padrão até a foto chegar.
// `imagePosition`: opcional, qual parte da foto priorizar no corte (ex.: 'center 30%').
//
// Textos de apoio — revisar com o responsável técnico antes de publicar a versão final.

export const trainings = [
  {
    slug: 'nr-05',
    code: 'NR-05',
    title: 'CIPA',
    fullTitle: 'Comissão Interna de Prevenção de Acidentes e de Assédio',
    image: 'images/nr-05.jpg',
    imagePosition: 'center 40%',
    summary: 'Capacitação dos membros da CIPA para prevenir acidentes e doenças no trabalho.',
    description:
      'Prepara os membros da CIPA para identificar riscos, investigar acidentes, propor melhorias e acompanhar as ações de prevenção na empresa, incluindo o combate ao assédio.',
    audience: 'Membros eleitos e indicados da CIPA e o representante nomeado da empresa.',
    topics: [
      'Atribuições e funcionamento da CIPA',
      'Estudo do ambiente e das condições de trabalho',
      'Identificação de riscos e mapa de riscos',
      'Investigação e análise de acidentes',
      'Noções de legislação trabalhista e previdenciária',
      'Prevenção e combate ao assédio sexual e outras formas de violência',
    ],
  },
  {
    slug: 'nr-06',
    code: 'NR-06',
    title: 'EPI',
    fullTitle: 'Equipamentos de Proteção Individual',
    image: 'images/nr-06.jpg',
    imagePosition: 'center 55%',
    summary: 'Uso correto, guarda e conservação dos Equipamentos de Proteção Individual.',
    description:
      'Orienta os trabalhadores sobre a escolha, o uso adequado, a higienização e a conservação dos EPIs, reforçando a responsabilidade de empregador e empregado.',
    audience: 'Todos os trabalhadores que utilizam EPI em suas atividades.',
    topics: [
      'O que é EPI e quando é obrigatório',
      'Certificado de Aprovação (CA)',
      'Responsabilidades do empregador e do empregado',
      'Uso, guarda, higienização e conservação',
      'Prática de colocação e retirada dos equipamentos',
    ],
  },
  {
    slug: 'nr-10',
    code: 'NR-10',
    title: 'Segurança em Eletricidade',
    fullTitle: 'Segurança em Instalações e Serviços em Eletricidade',
    image: 'images/nr-10.jpg',
    imagePosition: 'center 35%',
    summary: 'Prevenção de acidentes em instalações e serviços com eletricidade.',
    description:
      'Capacita profissionais que trabalham com instalações elétricas a reconhecer os riscos, aplicar medidas de controle e atuar com segurança, incluindo procedimentos de emergência.',
    audience: 'Profissionais que interagem com instalações elétricas e serviços com eletricidade.',
    topics: [
      'Riscos em instalações e serviços com eletricidade',
      'Medidas de controle e desenergização',
      'Equipamentos de proteção coletiva e individual',
      'Rotinas de trabalho e procedimentos',
      'Prevenção e combate a incêndio',
      'Primeiros socorros e acidentes de origem elétrica',
    ],
  },
  {
    slug: 'nr-11',
    code: 'NR-11',
    title: 'Transporte, Movimentação, Armazenagem e Manuseio de Materiais',
    fullTitle: 'Transporte, Movimentação, Armazenagem e Manuseio de Materiais',
    image: 'images/nr-11.jpg',
    imagePosition: 'center 45%',
    summary: 'Formação de operadores de empilhadeira e equipamentos de movimentação.',
    description:
      'Forma operadores para conduzir empilhadeiras e equipamentos de movimentação de cargas com segurança, com parte teórica e prática.',
    audience: 'Operadores de empilhadeira e de equipamentos de transporte de materiais.',
    topics: [
      'Legislação e responsabilidades do operador',
      'Componentes e funcionamento do equipamento',
      'Inspeção diária e manutenção básica',
      'Estabilidade, capacidade e movimentação de cargas',
      'Regras de circulação e sinalização',
      'Aula prática de operação',
    ],
  },
  {
    slug: 'nr-12',
    code: 'NR-12',
    title: 'Máquinas e Equipamentos',
    fullTitle: 'Segurança no Trabalho em Máquinas e Equipamentos',
    image: 'images/nr-12.jpg',
    imagePosition: 'center 45%',
    summary: 'Operação segura de máquinas e equipamentos.',
    description:
      'Capacita operadores e mantenedores a trabalhar com máquinas e equipamentos conhecendo seus riscos, dispositivos de segurança e procedimentos seguros.',
    audience: 'Operadores, ajudantes e equipe de manutenção de máquinas e equipamentos.',
    topics: [
      'Descrição e identificação dos riscos da máquina',
      'Funcionamento das proteções e dispositivos de segurança',
      'Procedimentos seguros de operação e manutenção',
      'Bloqueio e etiquetagem de energias',
      'Uso de EPI na operação',
      'Aula prática na máquina',
    ],
  },
  {
    slug: 'nr-18',
    code: 'NR-18',
    title: 'Construção Civil',
    fullTitle: 'Segurança e Saúde no Trabalho na Indústria da Construção',
    image: 'images/nr-18.jpg',
    imagePosition: 'center 70%',
    summary: 'Segurança no canteiro de obras e nas atividades da construção.',
    description:
      'Orienta os trabalhadores da construção sobre os riscos do canteiro de obras e as medidas de prevenção, do trabalho em altura às máquinas e instalações provisórias.',
    audience: 'Trabalhadores da indústria da construção, em obras de qualquer porte.',
    topics: [
      'Condições e meio ambiente de trabalho na construção',
      'Riscos do canteiro de obras e medidas de prevenção',
      'Escavações, andaimes e plataformas',
      'Proteção contra quedas de altura',
      'Máquinas, equipamentos e instalações elétricas provisórias',
      'Uso de EPI e proteções coletivas',
    ],
  },
  {
    slug: 'nr-20',
    code: 'NR-20',
    title: 'Inflamáveis e Combustíveis',
    fullTitle: 'Segurança e Saúde no Trabalho com Inflamáveis e Combustíveis',
    image: 'images/nr-20.jpg',
    imagePosition: 'center 40%',
    summary: 'Trabalho seguro com inflamáveis e combustíveis.',
    description:
      'Capacita os trabalhadores que atuam em instalações com inflamáveis e combustíveis a reconhecer os riscos, prevenir incêndios e explosões e agir em emergências.',
    audience: 'Trabalhadores de instalações que extraem, produzem, armazenam, transferem ou manuseiam inflamáveis e combustíveis.',
    topics: [
      'Propriedades dos inflamáveis e combustíveis',
      'Riscos de incêndio e explosão',
      'Controles coletivos e individuais',
      'Fontes de ignição e seu controle',
      'Permissão de trabalho',
      'Procedimentos em situações de emergência',
    ],
  },
  {
    slug: 'nr-33',
    code: 'NR-33',
    title: 'Espaço Confinado',
    fullTitle: 'Segurança e Saúde nos Trabalhos em Espaços Confinados',
    image: 'images/nr-33.jpg',
    imagePosition: 'center 45%',
    summary: 'Entrada e trabalho seguro em espaços confinados.',
    description:
      'Prepara trabalhadores autorizados, vigias e supervisores de entrada para atuar em espaços confinados com segurança, do reconhecimento dos riscos ao resgate.',
    audience: 'Trabalhadores autorizados, vigias e supervisores de entrada em espaços confinados.',
    topics: [
      'Definição e reconhecimento de espaços confinados',
      'Riscos atmosféricos e avaliação da atmosfera',
      'Permissão de Entrada e Trabalho (PET)',
      'Funções do vigia e do supervisor de entrada',
      'Equipamentos de proteção e de monitoramento',
      'Noções de resgate e primeiros socorros',
    ],
  },
  {
    slug: 'nr-35',
    code: 'NR-35',
    title: 'Trabalho em Altura',
    fullTitle: 'Trabalho em Altura',
    image: 'images/nr-35.jpg',
    imagePosition: 'center 30%',
    summary: 'Atividades acima de 2 metros com segurança.',
    description:
      'Capacita os trabalhadores para executar atividades acima de 2 metros do nível inferior, onde haja risco de queda, com planejamento, equipamentos adequados e procedimentos seguros.',
    audience: 'Trabalhadores que executam atividades em altura.',
    topics: [
      'Normas e regulamentos aplicáveis',
      'Análise de risco e condições impeditivas',
      'Riscos potenciais e medidas de prevenção',
      'Sistemas, equipamentos e procedimentos de proteção coletiva',
      'EPI para trabalho em altura: seleção, inspeção e uso',
      'Acidentes típicos e condutas em emergências',
    ],
  },
  {
    slug: 'brigada-de-incendio',
    code: 'Brigada',
    title: 'Brigada de Incêndio e Primeiros Socorros',
    fullTitle: 'Brigada de Incêndio e Primeiros Socorros',
    image: 'images/brigada-de-incendio.jpg',
    imagePosition: 'center 30%',
    summary: 'Prevenção e combate a incêndio, abandono de área e primeiros socorros.',
    description:
      'Forma a brigada da empresa para prevenir incêndios, agir nos primeiros minutos de uma emergência, conduzir o abandono de área e prestar os primeiros socorros.',
    audience: 'Colaboradores designados para compor a brigada de emergência da empresa.',
    topics: [
      'Teoria do fogo e classes de incêndio',
      'Uso de extintores e hidrantes',
      'Prática de combate a princípio de incêndio',
      'Plano de abandono de área',
      'Primeiros socorros e transporte de vítimas',
      'Avaliação inicial e RCP',
    ],
  },
]

export const getTraining = (slug) => trainings.find((t) => t.slug === slug)
