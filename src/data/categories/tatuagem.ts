import { CategoryBundle } from '../../types/simulator';

import TATTOO_PHOTO_ASSET from '../../assets/images/tattoo_studio_craft_1797190933166.jpg.asset.json';
const TATTOO_PHOTO = TATTOO_PHOTO_ASSET.url;
const TATTOO_PHOTO_DETAIL_2 = 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1600&q=85';

const bundle: CategoryBundle = {
  id: 'tatuagem',
  name: 'Estúdio de tatuagem',
  segmentTag: 'Arte Autoral e Tatuagem',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Contraste forte em grafite e preto fosco, com foco em estilos autorais, portfólio marcante e agendamento ágil.',
      highlights: ['Contraste grafite e off-white', 'Portfólio de estilos em destaque', 'Fluxo claro de orçamento'],
      palette: {
        pageBg: '#111215',
        surfaceBg: '#191B20',
        surfaceAltBg: '#22252C',
        textPrimary: '#F4F4F5',
        textSecondary: '#D4D4D8',
        textMuted: '#A1A1AA',
        accentBg: '#E4E4E7',
        accentText: '#F4F4F5',
        accentBorder: '#3F3F46',
        accentSoftBg: '#27272A',
        borderSubtle: '#272A30',
        heroBg: '#0B0C0E',
        heroText: '#FAFAFA',
        heroSubtext: '#D4D4D8',
        footerBg: '#070809',
        footerText: '#E4E4E7',
        isDarkHero: true,
        isDarkPage: true,
      },
      previewVisual: {
        kind: 'photo',
        src: TATTOO_PHOTO,
        alt: 'Bancada de tatuagem autoral da {{EMPRESA}}',
        caption: 'Fine Line & Blackwork',
        accentHex: '#E4E4E7',
        secondaryHex: '#52525B',
        surfaceHex: '#111215',
        tone: 'dark',
      },
      hero: {
        kicker: '{{EMPRESA}} · Estúdio de Tatuagem Autoral',
        headline: 'Traços autorais, técnica precisa e projetos desenhados para a sua pele.',
        subheadline:
          'No {{EMPRESA}}, cada tatuagem nasce de um estudo exclusivo de composição, anatomia e estilo, em um estúdio reservado com biossegurança rigorosa.',
        primaryCta: 'Solicitar orçamento',
        secondaryCta: 'Explorar estilos',
        visual: {
          kind: 'photo',
          src: TATTOO_PHOTO,
          alt: 'Estúdio de tatuagem autoral {{EMPRESA}} com artes botânicas e bancada',
          caption: 'Estúdio {{EMPRESA}} · Projetos Exclusivos',
          accentHex: '#F4F4F5',
          secondaryHex: '#3F3F46',
          surfaceHex: '#0B0C0E',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'O Estúdio',
        headline: 'Arte pensada para envelhecer bem na pele.',
        paragraphs: [
          'O {{EMPRESA}} combina pesquisa visual, desenho personalizado e ambiente privativo para tornar cada sessão tranquila do rascunho à cicatrização.',
          'Trabalhamos com materiais descartáveis, pigmentos certificados e orientação completa de cuidados pré e pós-tatuagem.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: portfólio real dos artistas, portfólio em alta resolução e endereço do {{EMPRESA}} serão aplicados na entrega final.',
        visual: {
          kind: 'tattoo-flash',
          alt: 'Desenho geométrico e botânico de estúdio de tatuagem',
          caption: 'Estudo de Traço e Composição',
          accentHex: '#E4E4E7',
          secondaryHex: '#52525B',
          surfaceHex: '#18181B',
          tone: 'dark',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Estilos e formatos de trabalho',
        subtitle: 'Especialidades artísticas desenvolvidas no {{EMPRESA}}.',
        items: [
          {
            id: 'fineline',
            name: 'Fine Line e Botânico',
            description:
              'Traços finos, delicados e detalhados com foco em harmonia anatômica e leveza visual.',
            highlight: 'Desenho sob medida',
            ctaLabel: 'Orçar ideia',
          },
          {
            id: 'blackwork',
            name: 'Blackwork e Sombras',
            description:
              'Composições de alto contraste em tinta preta, hachuras e preenchimentos sólidos.',
            highlight: 'Contraste marcante',
            ctaLabel: 'Enviar referência',
          },
          {
            id: 'autoral',
            name: 'Projetos Autorais Exclusivos',
            description:
              'Criações desenvolvidas a partir da sua história e referências visuais, nunca replicadas.',
            highlight: 'Arte única',
            ctaLabel: 'Agendar criação',
          },
          {
            id: 'cobertura',
            name: 'Reforma e Cobertura',
            description:
              'Estudo técnico prévio para renovar traços antigos ou integrar novas composições.',
            highlight: 'Avaliação presencial',
            ctaLabel: 'Consultar viabilidade',
          },
        ],
      },
      differentialsSection: {
        title: 'Padrão {{EMPRESA}}',
        subtitle: 'Estética autoral aliada a cuidado técnico e higiene.',
        items: [
          {
            id: 'bio',
            title: 'Biossegurança rigorosa',
            description: 'Bancada preparada individualmente com insumos estéreis e descarte adequado.',
          },
          {
            id: 'anatomia',
            title: 'Estudo de anatomia',
            description: 'Ajuste de escala e posicionamento respeitando o movimento natural do corpo.',
          },
          {
            id: 'exclusivo',
            title: 'Atendimento com hora marcada',
            description: 'Estúdio silencioso e organizado para conforto durante sessões curtas ou longas.',
          },
          {
            id: 'pos',
            title: 'Guia de cicatrização',
            description: 'Instruções claras de higiene, hidratação e proteção solar após a sessão.',
          },
        ],
      },
      gallerySection: {
        title: 'Portfólio e estudos visuais',
        subtitle: 'Mostra de estilos e atmosfera artística do {{EMPRESA}}.',
        items: [
          {
            id: 'tg1',
            title: 'Sessão em bancada',
            subtitle: 'Precisão e iluminação direcionada no estúdio',
            visual: {
              kind: 'photo',
              src: TATTOO_PHOTO,
              alt: 'Artista tatuando em bancada iluminada',
              accentHex: '#F4F4F5',
              secondaryHex: '#27272A',
              surfaceHex: '#111215',
              tone: 'dark',
              objectPosition: 'right center',
            },
          },
          {
            id: 'tg2',
            title: 'Estudos em papel algodão',
            subtitle: 'Flash sheets e rascunhos botânicos exclusivos',
            visual: {
              kind: 'photo',
              src: TATTOO_PHOTO_DETAIL_2,
              alt: 'Desenhos botânicos de tatuagem em papel algodão',
              accentHex: '#D4D4D8',
              secondaryHex: '#27272A',
              surfaceHex: '#18181B',
              tone: 'dark',
              objectPosition: 'left top',
            },
          },
          {
            id: 'tg3',
            title: 'Geometria sacra e simetria',
            subtitle: 'Linhas precisas e equilíbrio estrutural',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1600&q=85',
              alt: 'Composição geométrica para tatuagem',
              accentHex: '#E4E4E7',
              secondaryHex: '#71717A',
              surfaceHex: '#141519',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'tg4',
            title: 'Minimalismo em traço fino',
            subtitle: 'Símbolos e composições sutis de alto impacto',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1600&q=85',
              alt: 'Estudo de composição fine line',
              accentHex: '#D4D4D8',
              secondaryHex: '#52525B',
              surfaceHex: '#191B20',
              tone: 'dark',
              variant: 3,
            },
          },
        ],
      },
      processSection: {
        title: 'Como agendar sua tatuagem',
        subtitle: 'Do primeiro contato ao dia da sessão.',
        steps: [
          {
            stepNumber: '01',
            title: 'Envie sua ideia',
            description: 'Compartilhe o estilo desejado, tamanho aproximado em centímetros e região do corpo.',
          },
          {
            stepNumber: '02',
            title: 'Orçamento e agenda',
            description: 'Avaliamos a complexidade da arte e apresentamos o valor e datas disponíveis.',
          },
          {
            stepNumber: '03',
            title: 'Desenho e ajustes',
            description: 'Alinhamento da arte exclusiva com ajustes de proporção diretamente para o seu corpo.',
          },
          {
            stepNumber: '04',
            title: 'Sessão e cuidados',
            description: 'Execução no estúdio com orientações detalhadas para uma cicatrização limpa.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas e cuidados',
        items: [
          {
            question: 'O que preciso enviar para pedir um orçamento no {{EMPRESA}}?',
            answer:
              'Informe a ideia ou referências visuais, o local do corpo e o tamanho aproximado em centímetros.',
          },
          {
            question: 'Vocês tatuam artes trazidas pelo cliente?',
            answer:
              'Utilizamos referências como ponto de partida para criar uma composição adaptada e autoral, evitando cópias idênticas de trabalhos de outros artistas.',
          },
          {
            question: 'Quais cuidados devo ter antes e depois da sessão?',
            answer:
              'Antes da sessão, recomenda-se boa hidratação, descanso e alimentação adequada. Após tatuar, entregamos um guia completo de higienização, uso de pomada indicada e proteção solar.',
          },
          {
            question: 'Menores de idade podem tatuar?',
            answer: 'Seguimos rigorosamente a legislação vigente aplicável ao atendimento de estúdios.',
          },
        ],
      },
      closingSection: {
        headline: 'Tire sua próxima tatuagem do papel com o {{EMPRESA}}.',
        description: 'Envie suas referências, tamanho e local do corpo para consultar a agenda.',
        ctaLabel: 'Solicitar orçamento',
      },
      footer: {
        tagline: '{{EMPRESA}} · Estúdio de Tatuagem Autoral e Projetos Exclusivos.',
        illustrativeContact: {
          locationLabel: 'Estúdio privativo (endereço configurado na publicação)',
          scheduleLabel: 'Atendimento exclusivamente com hora marcada',
          channelLabel: 'Orçamentos e agenda via WhatsApp',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Atmosfera dark-gallery com acentos em grafite profundo e bronze discreto, apresentando o estúdio como uma galeria de arte.',
      highlights: ['Estética dark-gallery autoral', 'Tipografia editorial contrastante', 'Apresentação de portfólio em destaque'],
      palette: {
        pageBg: '#09090B',
        surfaceBg: '#121215',
        surfaceAltBg: '#18181C',
        textPrimary: '#FAF8F5',
        textSecondary: '#D4CFC7',
        textMuted: '#8F8A82',
        accentBg: '#C8A97E',
        accentText: '#D6B98E',
        accentBorder: '#3E362B',
        accentSoftBg: '#1F1B16',
        borderSubtle: '#232329',
        heroBg: '#060608',
        heroText: '#FAF8F5',
        heroSubtext: '#C8C3BB',
        footerBg: '#050507',
        footerText: '#D4CFC7',
        isDarkHero: true,
        isDarkPage: true,
      },
      previewVisual: {
        kind: 'tattoo-geometry',
        alt: 'Visual dark-gallery do estúdio {{EMPRESA}}',
        caption: 'Galeria & Pele',
        accentHex: '#D6B98E',
        secondaryHex: '#27272A',
        surfaceHex: '#09090B',
        tone: 'dark',
        variant: 2,
      },
      hero: {
        kicker: '{{EMPRESA}} · Atelier de Tatuagem',
        headline: 'Quando o desenho autoral encontra a precisão da agulha.',
        subheadline:
          'Um atelier reservado onde cada projeto é concebido sob medida, unindo composição clássica, traços contemporâneos e execução técnica refinada.',
        primaryCta: 'Reservar avaliação de projeto',
        secondaryCta: 'Ver acervo visual',
        visual: {
          kind: 'photo',
          src: TATTOO_PHOTO,
          alt: 'Atmosfera editorial do atelier de tatuagem {{EMPRESA}}',
          caption: 'Atelier {{EMPRESA}}',
          accentHex: '#D6B98E',
          secondaryHex: '#18181B',
          surfaceHex: '#060608',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Conceito do Atelier',
        headline: 'Cada peça nasce em diálogo direto entre artista e pele.',
        paragraphs: [
          'No {{EMPRESA}}, recusamos produções em série. Cada sessão começa pela escuta do significado, pela leitura anatômica e pela escolha cuidadosa da espessura de linha e textura.',
          'O ambiente privativo favorece concentração absoluta e uma experiência confortável, sem pressa ou aglomerações.',
        ],
        illustrativeNote:
          'Apresentação ilustrativa: os trabalhos reais, equipe de artistas e agenda oficial serão integrados na entrega do site do {{EMPRESA}}.',
        visual: {
          kind: 'tattoo-geometry',
          alt: 'Geometria autoral do {{EMPRESA}}',
          caption: 'Curadoria e Desenho Único',
          accentHex: '#D6B98E',
          secondaryHex: '#3F3F46',
          surfaceHex: '#121215',
          tone: 'dark',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Especialidades do atelier',
        subtitle: 'Linguagens visuais trabalhadas com profundidade técnica no {{EMPRESA}}.',
        items: [
          {
            id: 'tp1',
            name: 'Projetos Autorais de Grande e Média Escala',
            description:
              'Fechamentos, composições para costas, braços e pernas pensadas em fluxo contínuo com a musculatura.',
            highlight: 'Estudo anatômico',
            ctaLabel: 'Iniciar projeto',
          },
          {
            id: 'tp2',
            name: 'Botânica & Fine Line Refinado',
            description:
              'Ilustrações orgânicas com pontilhismo sutil, equilíbrio de respiro e durabilidade de traço.',
            highlight: 'Riqueza de detalhes',
            ctaLabel: 'Solicitar orçamento',
          },
          {
            id: 'tp3',
            name: 'Blackwork Arquitetônico',
            description:
              'Formas geométricas, gravuras contemporâneas e contrastes profundos em preto puro.',
            highlight: 'Identidade forte',
            ctaLabel: 'Consultar agenda',
          },
          {
            id: 'tp4',
            name: 'Consultoria de Cobertura',
            description:
              'Releitura estética para transformar marcas antigas em uma nova peça coesa.',
            highlight: 'Análise técnica',
            ctaLabel: 'Agendar avaliação',
          },
        ],
      },
      differentialsSection: {
        title: 'Assinatura {{EMPRESA}}',
        subtitle: 'Cuidado estético e rigor sanitário em cada detalhe.',
        items: [
          {
            id: 'tdp1',
            title: 'Atelier privativo',
            description: 'Atendimento por sessão reservada, garantindo privacidade e foco.',
          },
          {
            id: 'tdp2',
            title: 'Desenhos inéditos',
            description: 'Artes criadas exclusivamente para cada cliente, nunca repetidas.',
          },
          {
            id: 'tdp3',
            title: 'Insumos de alta performance',
            description: 'Agulhas, pigmentos e barreiras descartáveis dentro dos padrões sanitários.',
          },
          {
            id: 'tdp4',
            title: 'Acompanhamento pós-sessão',
            description: 'Orientações minuciosas de cicatrização e revisão após recuperação da pele.',
          },
        ],
      },
      gallerySection: {
        title: 'Acervo e estudos',
        subtitle: 'Mostra visual da estética do {{EMPRESA}}.',
        items: [
          {
            id: 'tpg1',
            title: 'Arte em processo',
            subtitle: 'Execução concentrada no atelier',
            visual: {
              kind: 'photo',
              src: TATTOO_PHOTO,
              alt: 'Tatuadora em estúdio com luz lateral',
              accentHex: '#D6B98E',
              secondaryHex: '#18181B',
              surfaceHex: '#09090B',
              tone: 'dark',
              objectPosition: 'center',
            },
          },
          {
            id: 'tpg2',
            title: 'Simetria e gravura',
            subtitle: 'Estudos geométricos de alto contraste',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1600&q=85',
              alt: 'Gravura geométrica em bronze e grafite',
              accentHex: '#D6B98E',
              secondaryHex: '#52525B',
              surfaceHex: '#121215',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'tpg3',
            title: 'Pranchas botânicas',
            subtitle: 'Cadernos de estudo e flashs exclusivos',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1600&q=85',
              alt: 'Prancha de estudos fine line',
              accentHex: '#C8A97E',
              secondaryHex: '#3F3F46',
              surfaceHex: '#18181C',
              tone: 'dark',
              variant: 3,
            },
          },
          {
            id: 'tpg4',
            title: 'Detalhe de bancada',
            subtitle: 'Organização minimalista e materiais estéreis',
            visual: {
              kind: 'photo',
              src: TATTOO_PHOTO,
              alt: 'Desenhos em papel artesanal e materiais de estúdio',
              accentHex: '#E7D4B5',
              secondaryHex: '#27272A',
              surfaceHex: '#0B0B0D',
              tone: 'dark',
              objectPosition: 'left center',
            },
          },
        ],
      },
      processSection: {
        title: 'Fluxo de criação',
        subtitle: 'Do conceito inicial à pele cicatrizada.',
        steps: [
          {
            stepNumber: '01',
            title: 'Briefing criativo',
            description: 'Envie tema, referências, tamanho estimado e área anatômica.',
          },
          {
            stepNumber: '02',
            title: 'Proposta e agendamento',
            description: 'Definição de orçamento, duração estimada e reserva de data.',
          },
          {
            stepNumber: '03',
            title: 'Sessão no atelier',
            description: 'Ajuste final do decalque na pele e execução em ambiente tranquilo.',
          },
          {
            stepNumber: '04',
            title: 'Cuidados e revisão',
            description: 'Protocolo de pós-tatuagem para preservar definição e contraste.',
          },
        ],
      },
      faqSection: {
        title: 'Orientações e dúvidas',
        items: [
          {
            question: 'Posso conhecer a arte antes do dia da sessão?',
            answer:
              'Os alinhamentos de estudo e ajustes finais seguem o cronograma combinado com o artista na confirmação do agendamento.',
          },
          {
            question: 'Como devo cuidar da tatuagem nos primeiros dias?',
            answer:
              'Higienização suave, hidratação orientada, evitar exposição solar direta, piscina e atrito intenso durante a cicatrização.',
          },
          {
            question: 'Como funciona o sinal de reserva de data?',
            answer:
              'As condições de reserva e reagendamento são informadas de forma clara antes da confirmação do horário.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende seu projeto autoral no {{EMPRESA}}.',
        description: 'Compartilhe sua ideia para receber orçamento e datas disponíveis.',
        ctaLabel: 'Solicitar orçamento',
      },
      footer: {
        tagline: '{{EMPRESA}} · Atelier de Tatuagem Autoral.',
        illustrativeContact: {
          locationLabel: 'Atelier privativo · Localização configurável',
          scheduleLabel: 'Sessões exclusivas com hora marcada',
          channelLabel: 'Atendimento direto para projetos',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Preto, cinza-papel e branco-giz inspirados em estúdios de gravura e fine line contemporâneo.',
      highlights: ['Estética de papel e nanquim', 'Portfólio direto sem ruído', 'Foco em fine line e traços puros'],
      palette: {
        pageBg: '#F4F4F2',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EAEAE6',
        textPrimary: '#141413',
        textSecondary: '#3F3F3C',
        textMuted: '#71716C',
        accentBg: '#18181B',
        accentText: '#18181B',
        accentBorder: '#D4D4CE',
        accentSoftBg: '#E7E7E2',
        borderSubtle: '#DEDED8',
        heroBg: '#F4F4F2',
        heroText: '#141413',
        heroSubtext: '#4A4A46',
        footerBg: '#141413',
        footerText: '#F4F4F2',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'tattoo-flash',
        alt: 'Visual minimalista de papel e nanquim para {{EMPRESA}}',
        caption: 'Nanquim & Traço',
        accentHex: '#18181B',
        secondaryHex: '#A1A1AA',
        surfaceHex: '#EAEAE6',
        tone: 'light',
        variant: 3,
      },
      hero: {
        kicker: '{{EMPRESA}} · Tatuagem',
        headline: 'Menos excesso. Mais intenção em cada linha.',
        subheadline:
          'Estúdio especializado em traços finos, composições minimalistas e projetos sob medida no {{EMPRESA}}.',
        primaryCta: 'Pedir orçamento',
        visual: {
          kind: 'tattoo-flash',
          alt: 'Estudo minimalista em nanquim e geometria',
          caption: 'Estúdio {{EMPRESA}}',
          accentHex: '#18181B',
          secondaryHex: '#71717A',
          surfaceHex: '#EAEAE6',
          tone: 'light',
          variant: 3,
        },
      },
      about: {
        sectionTitle: 'Manifesto visual',
        headline: 'Desenhos limpos que respiram junto com a pele.',
        paragraphs: [
          'O {{EMPRESA}} aposta na clareza do traço preto, nas proporções equilibradas e no respeito ao espaço vazio da pele.',
        ],
        illustrativeNote:
          'Demonstração ilustrativa: galeria autoral real e dados de contato do {{EMPRESA}} serão inseridos na publicação.',
        visual: {
          kind: 'photo',
          src: TATTOO_PHOTO,
          alt: 'Estúdio e desenhos em papel artesanal',
          caption: 'Caderno de Estudos',
          accentHex: '#18181B',
          secondaryHex: '#A1A1AA',
          surfaceHex: '#FFFFFF',
          tone: 'light',
          objectPosition: 'left center',
        },
      },
      servicesSection: {
        title: 'Estilos',
        subtitle: 'Trabalhos desenvolvidos no {{EMPRESA}}.',
        items: [
          {
            id: 'tm1',
            name: 'Fine Line',
            description: 'Traços delicados com leitura nítida e delicadeza anatômica.',
            ctaLabel: 'Orçar',
          },
          {
            id: 'tm2',
            name: 'Botânico e Orgânico',
            description: 'Folhagens, flores e ilustrações em nanquim preto.',
            ctaLabel: 'Orçar',
          },
          {
            id: 'tm3',
            name: 'Escritas e Símbolos',
            description: 'Tipografia autoral e composições minimalistas.',
            ctaLabel: 'Orçar',
          },
          {
            id: 'tm4',
            name: 'Flashs Autorais',
            description: 'Desenhos disponíveis para escolha rápida em tamanhos definidos.',
            ctaLabel: 'Consultar',
          },
        ],
      },
      differentialsSection: {
        title: 'Cuidados e princípios',
        subtitle: 'Simplicidade e rigor no atendimento.',
        items: [
          {
            id: 'tdm1',
            title: 'Material 100% descartável',
            description: 'Protocolo rígido de limpeza e esterilização.',
          },
          {
            id: 'tdm2',
            title: 'Atendimento reservado',
            description: 'Ambiente silencioso com hora marcada.',
          },
          {
            id: 'tdm3',
            title: 'Proporção estudada',
            description: 'Testes de tamanho na pele antes de iniciar.',
          },
          {
            id: 'tdm4',
            title: 'Pós-tatuagem claro',
            description: 'Orientações diretas para cicatrização uniforme.',
          },
        ],
      },
      gallerySection: {
        title: 'Galeria',
        subtitle: 'Recortes do estilo {{EMPRESA}}.',
        items: [
          {
            id: 'tmg1',
            title: 'Prancha em papel',
            subtitle: 'Desenhos originais preparados à mão',
            visual: {
              kind: 'photo',
              src: TATTOO_PHOTO,
              alt: 'Prancha com desenhos botânicos',
              accentHex: '#18181B',
              secondaryHex: '#A1A1AA',
              surfaceHex: '#EAEAE6',
              tone: 'light',
              objectPosition: 'left top',
            },
          },
          {
            id: 'tmg2',
            title: 'Geometria essencial',
            subtitle: 'Equilíbrio de linhas e pontos',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1600&q=85',
              alt: 'Geometria essencial em preto',
              accentHex: '#18181B',
              secondaryHex: '#71717A',
              surfaceHex: '#FFFFFF',
              tone: 'light',
              variant: 1,
            },
          },
        ],
      },
      processSection: {
        title: 'Agendamento',
        subtitle: 'Direto ao ponto.',
        steps: [
          {
            stepNumber: '01',
            title: 'Ideia e medidas',
            description: 'Envie referência, tamanho em cm e região.',
          },
          {
            stepNumber: '02',
            title: 'Orçamento',
            description: 'Receba valor e opções de data.',
          },
          {
            stepNumber: '03',
            title: 'Sessão',
            description: 'Execução cuidadosa no estúdio.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas',
        items: [
          {
            question: 'Como funciona a cicatrização do fine line?',
            answer: 'Exige hidratação equilibrada, limpeza leve e zero sol direto nas primeiras semanas.',
          },
          {
            question: 'Posso levar um acompanhante?',
            answer: 'Informamos as diretrizes do estúdio no momento da confirmação do horário.',
          },
          {
            question: 'Qual o valor mínimo?',
            answer: 'Os valores dependem de tamanho, detalhe e região do corpo, calculados no orçamento.',
          },
        ],
      },
      closingSection: {
        headline: 'Solicite seu orçamento no {{EMPRESA}}.',
        description: 'Envie sua ideia e receba disponibilidade de agenda.',
        ctaLabel: 'Falar com o estúdio',
      },
      footer: {
        tagline: '{{EMPRESA}} · Estúdio de Tatuagem.',
        illustrativeContact: {
          locationLabel: 'Endereço ilustrativo para demonstração',
          scheduleLabel: 'Somente com agendamento',
          channelLabel: 'Atendimento direto',
        },
      },
    },
  },
};

export default bundle;
