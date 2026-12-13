import { CategoryBundle } from '../../types/simulator';

import NUTRITION_PHOTO_ASSET from '../../assets/images/nutrition_organic_table_1797190931977.jpg.asset.json';
const NUTRITION_PHOTO = NUTRITION_PHOTO_ASSET.url;
const NUTRITION_PHOTO_DETAIL_2 = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=85';

const bundle: CategoryBundle = {
  id: 'nutricao',
  name: 'Nutrição',
  segmentTag: 'Alimentação e Bem-Estar',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Visual fresco em verde-folha e branco natural, combinando fotografia orgânica real com planejamento alimentar prático.',
      highlights: ['Fotografia gastronômica real', 'Planos de consulta estruturados', 'Linguagem leve e motivadora'],
      palette: {
        pageBg: '#F9FBF9',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#ECF5EE',
        textPrimary: '#13261B',
        textSecondary: '#344E3E',
        textMuted: '#617A6A',
        accentBg: '#1F7A4C',
        accentText: '#19663F',
        accentBorder: '#BCE0C9',
        accentSoftBg: '#E3F3E9',
        borderSubtle: '#DFEBE2',
        heroBg: '#F1F8F3',
        heroText: '#13261B',
        heroSubtext: '#3F5949',
        footerBg: '#112419',
        footerText: '#F2F7F4',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: NUTRITION_PHOTO,
        alt: 'Mesa com alimentos naturais e saudáveis para {{EMPRESA}}',
        caption: 'Alimentação Real & Equilíbrio',
        accentHex: '#1F7A4C',
        secondaryHex: '#A7D7B8',
        surfaceHex: '#ECF5EE',
        tone: 'light',
      },
      hero: {
        kicker: '{{EMPRESA}} · Nutrição Clínica e Comportamental',
        headline: 'Planejamento alimentar possível para a sua rotina real.',
        subheadline:
          'Na {{EMPRESA}}, cada plano nutricional respeita suas preferências, horários e objetivos, transformando a relação com a comida em saúde sustentável.',
        primaryCta: 'Agendar consulta nutricional',
        secondaryCta: 'Ver áreas de atuação',
        visual: {
          kind: 'photo',
          src: NUTRITION_PHOTO,
          alt: 'Alimentos frescos, folhas, abacate e cítricos organizados para plano nutricional da {{EMPRESA}}',
          caption: 'Comida de Verdade · {{EMPRESA}}',
          accentHex: '#1F7A4C',
          secondaryHex: '#84CC16',
          surfaceHex: '#ECF5EE',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Filosofia Nutricional',
        headline: 'Sem dietas restritivas impossíveis. Foco em consistência e prazer ao comer.',
        paragraphs: [
          'A {{EMPRESA}} trabalha com nutrição baseada em evidências e adaptada à vida cotidiana: trabalho, família, treinos e momentos sociais.',
          'O plano alimentar é construído junto com você durante a consulta, com substituições práticas e orientações claras para compras e preparo.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: especializações, CRN e endereço real serão atualizados com os dados oficiais da {{EMPRESA}}.',
        visual: {
          kind: 'nutri-botanical',
          alt: 'Composição botânica orgânica para nutrição',
          caption: 'Equilíbrio Orgânico',
          accentHex: '#1F7A4C',
          secondaryHex: '#86EFAC',
          surfaceHex: '#ECFDF5',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Serviços nutricionais',
        subtitle: 'Acompanhamento sob medida para diferentes metas na {{EMPRESA}}.',
        items: [
          {
            id: 'consulta',
            name: 'Consulta Nutricional Completa',
            description:
              'Avaliação de rotina alimentar, hábitos, exames laboratoriais e definição de metas realistas.',
            highlight: 'Plano personalizado',
            ctaLabel: 'Agendar consulta',
          },
          {
            id: 'reeducacao',
            name: 'Reeducação Alimentar',
            description:
              'Construção gradual de autonomia nas escolhas, leitura de rótulos e organização semanal das refeições.',
            highlight: 'Sem radicalismos',
            ctaLabel: 'Conhecer programa',
          },
          {
            id: 'esportiva',
            name: 'Nutrição Esportiva',
            description:
              'Estratégias de energia, hidratação e recuperação muscular alinhadas à sua modalidade e volume de treino.',
            highlight: 'Suporte ao desempenho',
            ctaLabel: 'Solicitar horário',
          },
          {
            id: 'acompanhamento',
            name: 'Acompanhamento Contínuo',
            description:
              'Retornos periódicos para ajustar cardápios conforme mudanças de estação, rotina e evolução corporal.',
            highlight: 'Ajustes periódicos',
            ctaLabel: 'Agendar retorno',
          },
        ],
      },
      differentialsSection: {
        title: 'Por que escolher a {{EMPRESA}}',
        subtitle: 'Prática nutricional pensada para caber no seu dia a dia.',
        items: [
          {
            id: 'flexivel',
            title: 'Cardápio com opções reais',
            description: 'Alimentos acessíveis e listas de trocas simples para evitar monotonia.',
          },
          {
            id: 'escuta',
            title: 'Olhar integral para a rotina',
            description: 'Sono, horários de trabalho e preferências culturais entram na conta do planejamento.',
          },
          {
            id: 'materiais',
            title: 'Guia prático pós-consulta',
            description: 'Orientações de organização semanal, combinações rápidas e ideias de lanches.',
          },
          {
            id: 'modalidade',
            title: 'Presencial ou online',
            description: 'Flexibilidade para realizar seu acompanhamento no formato mais conveniente.',
          },
        ],
      },
      gallerySection: {
        title: 'Universo alimentar e consulta',
        subtitle: 'Referências visuais de nutrição e planejamento na {{EMPRESA}}.',
        items: [
          {
            id: 'ng1',
            title: 'Alimentos in natura e sazonais',
            subtitle: 'Base colorida e nutritiva para o cotidiano',
            visual: {
              kind: 'photo',
              src: NUTRITION_PHOTO,
              alt: 'Refeição fresca com vegetais e frutas',
              accentHex: '#1F7A4C',
              secondaryHex: '#A7D7B8',
              surfaceHex: '#ECF5EE',
              tone: 'light',
              objectPosition: 'left center',
            },
          },
          {
            id: 'ng2',
            title: 'Planejamento semanal',
            subtitle: 'Organização de refeições sem improviso',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=85',
              alt: 'Planejamento nutricional estruturado',
              accentHex: '#15803D',
              secondaryHex: '#BBF7D0',
              surfaceHex: '#F0FDF4',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'ng3',
            title: 'Equilíbrio metabólico',
            subtitle: 'Combinações inteligentes de fibras, proteínas e gorduras boas',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1600&q=85',
              alt: 'Composição botânica nutricional',
              accentHex: '#047857',
              secondaryHex: '#6EE7B7',
              surfaceHex: '#ECFDF5',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'ng4',
            title: 'Variedade no prato',
            subtitle: 'Receitas práticas para café, almoço e jantar',
            visual: {
              kind: 'photo',
              src: NUTRITION_PHOTO_DETAIL_2,
              alt: 'Tigelas com frutas vermelhas e tomates frescos',
              accentHex: '#166534',
              secondaryHex: '#86EFAC',
              surfaceHex: '#F1F8F3',
              tone: 'light',
              objectPosition: 'right bottom',
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona a consulta',
        subtitle: 'Quatro passos do agendamento ao plano em mãos.',
        steps: [
          {
            stepNumber: '01',
            title: 'Agendamento',
            description: 'Escolha a modalidade presencial ou online e receba um breve questionário prévio.',
          },
          {
            stepNumber: '02',
            title: 'Avaliação em consulta',
            description: 'Conversa detalhada sobre rotina, histórico de saúde, exames e preferências alimentares.',
          },
          {
            stepNumber: '03',
            title: 'Entrega do planejamento',
            description: 'Recebimento do plano alimentar personalizado com opções de substituição e receitas.',
          },
          {
            stepNumber: '04',
            title: 'Acompanhamento',
            description: 'Suporte para dúvidas e consultas de retorno para consolidar hábitos.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'O plano alimentar da {{EMPRESA}} é muito caro de seguir?',
            answer:
              'Não. O cardápio é montado com base no seu orçamento e nos alimentos que você já costuma encontrar com facilidade.',
          },
          {
            question: 'Preciso levar exames de sangue na primeira consulta?',
            answer:
              'Se tiver exames recentes, eles ajudam bastante. Caso não tenha, avaliamos em consulta se há necessidade de solicitá-los ou orientá-los.',
          },
          {
            question: 'Vocês atendem alimentação vegetariana ou com restrições?',
            answer:
              'Sim, todo planejamento respeita intolerâncias, alergias e escolhas alimentares individuais.',
          },
          {
            question: 'Em quanto tempo recebo meu plano após a consulta?',
            answer:
              'O prazo de envio e os canais de acompanhamento são informados diretamente durante o atendimento.',
          },
        ],
      },
      closingSection: {
        headline: 'Construa uma rotina alimentar mais leve com a {{EMPRESA}}.',
        description: 'Solicite um horário para sua consulta nutricional presencial ou online.',
        ctaLabel: 'Agendar consulta',
      },
      footer: {
        tagline: '{{EMPRESA}} · Nutrição clínica, esportiva e reeducação alimentar.',
        illustrativeContact: {
          locationLabel: 'Consultório e atendimento online (dados ilustrativos)',
          scheduleLabel: 'Atendimento com hora marcada',
          channelLabel: 'Agendamento rápido pelo WhatsApp',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Direção editorial em verde-floresta e linho quente, unindo estética gastronômica sofisticada e cuidado nutricional completo.',
      highlights: ['Verde-floresta e linho natural', 'Editorial gastronômico refinado', 'Apresentação consultiva de alto valor'],
      palette: {
        pageBg: '#FBF9F4',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#162D20',
        textPrimary: '#16231B',
        textSecondary: '#3B4A40',
        textMuted: '#6C7870',
        accentBg: '#1D422E',
        accentText: '#1D422E',
        accentBorder: '#CBD6CE',
        accentSoftBg: '#E9EFEA',
        borderSubtle: '#E5E0D5',
        heroBg: '#13271C',
        heroText: '#FAF8F3',
        heroSubtext: '#CFDAD3',
        footerBg: '#0E1D15',
        footerText: '#F0ECE3',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'nutri-botanical',
        alt: 'Visual editorial orgânico da {{EMPRESA}}',
        caption: 'Nutrição de Precisão',
        accentHex: '#86EFAC',
        secondaryHex: '#1D422E',
        surfaceHex: '#13271C',
        tone: 'dark',
        variant: 2,
      },
      hero: {
        kicker: '{{EMPRESA}} · Nutrição & Longevidade',
        headline: 'Nutrição pensada como estilo de vida, energia e equilíbrio duradouro.',
        subheadline:
          'Na {{EMPRESA}}, cada consulta traduz ciência nutricional em escolhas prazerosas, respeitando sua biologia e sua rotina.',
        primaryCta: 'Agendar consulta',
        secondaryCta: 'Explorar programas',
        visual: {
          kind: 'photo',
          src: NUTRITION_PHOTO,
          alt: 'Composição gastronômica saudável da {{EMPRESA}}',
          caption: 'Vitalidade à Mesa · {{EMPRESA}}',
          accentHex: '#6EE7B7',
          secondaryHex: '#1D422E',
          surfaceHex: '#13271C',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Visão Clínica',
        headline: 'Comer bem não precisa ser complexo — precisa ser pensado para você.',
        paragraphs: [
          'A {{EMPRESA}} desenvolve acompanhamentos que unem investigação clínica minuciosa, comportamento alimentar e gastronomia prática.',
          'Nosso objetivo é que você ganhe autonomia para fazer boas escolhas em casa, no trabalho ou em viagens, sem culpa e sem fórmulas genéricas.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: credenciais, especialidades e dados de atendimento serão personalizados com os registros reais da {{EMPRESA}}.',
        visual: {
          kind: 'nutri-plan',
          alt: 'Planejamento nutricional sob medida',
          caption: 'Estratégia Alimentar Individual',
          accentHex: '#1D422E',
          secondaryHex: '#A3B8A8',
          surfaceHex: '#F2EFE8',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Programas de acompanhamento',
        subtitle: 'Protocolos individualizados na {{EMPRESA}}.',
        items: [
          {
            id: 'np1',
            name: 'Consulta Nutricional Estratégica',
            description:
              'Análise aprofundada de histórico clínico, rotina metabólica e hábitos alimentares para traçar metas claras.',
            highlight: 'Plano exclusivo',
            ctaLabel: 'Reservar horário',
          },
          {
            id: 'np2',
            name: 'Nutrição para Saúde e Bem-Estar',
            description:
              'Cuidado com vitalidade, saúde intestinal, qualidade do sono e disposição ao longo do dia.',
            highlight: 'Olhar integrativo',
            ctaLabel: 'Consultar detalhes',
          },
          {
            id: 'np3',
            name: 'Nutrição Esportiva Personalizada',
            description:
              'Ajuste fino de macronutrientes e timing alimentar para treinos de força, corrida ou endurance.',
            highlight: 'Periodização alimentar',
            ctaLabel: 'Agendar avaliação',
          },
          {
            id: 'np4',
            name: 'Reeducação e Comportamento Alimentar',
            description:
              'Ferramentas práticas para lidar com fome emocional, organização de despensa e rotina familiar.',
            highlight: 'Mudança sustentável',
            ctaLabel: 'Saber mais',
          },
        ],
      },
      differentialsSection: {
        title: 'Diferenciais do acompanhamento',
        subtitle: 'Atenção personalizada antes, durante e depois da consulta.',
        items: [
          {
            id: 'ndp1',
            title: 'Cardápios sob medida',
            description: 'Construídos conforme seu paladar, rotina culinária e disponibilidade de tempo.',
          },
          {
            id: 'ndp2',
            title: 'Materiais visuais de apoio',
            description: 'Guias de porções, receitas rápidas e listas de compras organizadas por seção.',
          },
          {
            id: 'ndp3',
            title: 'Acompanhamento próximo',
            description: 'Ajustes contínuos para garantir que o plano evolua junto com o seu dia a dia.',
          },
          {
            id: 'ndp4',
            title: 'Clínica acolhedora',
            description: 'Atendimento tranquilo presencialmente ou por videochamada.',
          },
        ],
      },
      gallerySection: {
        title: 'Estética natural e planejamento',
        subtitle: 'Mostra visual da abordagem da {{EMPRESA}}.',
        items: [
          {
            id: 'npg1',
            title: 'Ingredientes frescos',
            subtitle: 'Prioridade a alimentos integrais e minimamente processados',
            visual: {
              kind: 'photo',
              src: NUTRITION_PHOTO,
              alt: 'Ingredientes frescos em mesa de madeira',
              accentHex: '#1D422E',
              secondaryHex: '#86EFAC',
              surfaceHex: '#F2EFE8',
              tone: 'light',
              objectPosition: 'center top',
            },
          },
          {
            id: 'npg2',
            title: 'Botânica e vitalidade',
            subtitle: 'Combinações ricas em micronutrientes e fibras',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1600&q=85',
              alt: 'Ilustração botânica orgânica',
              accentHex: '#6EE7B7',
              secondaryHex: '#1D422E',
              surfaceHex: '#13271C',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'npg3',
            title: 'Arquitetura da rotina',
            subtitle: 'Refeições planejadas para semanas produtivas',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=85',
              alt: 'Arquitetura de planejamento alimentar',
              accentHex: '#1D422E',
              secondaryHex: '#B6C9BA',
              surfaceHex: '#F6F3EC',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'npg4',
            title: 'Sabor e leveza',
            subtitle: 'Equilíbrio nutricional sem abrir mão do prazer',
            visual: {
              kind: 'photo',
              src: NUTRITION_PHOTO,
              alt: 'Seleção de frutas e vegetais frescos',
              accentHex: '#34D399',
              secondaryHex: '#13271C',
              surfaceHex: '#13271C',
              tone: 'dark',
              objectPosition: 'right center',
            },
          },
        ],
      },
      processSection: {
        title: 'Etapas da consultoria',
        subtitle: 'Da análise inicial ao acompanhamento contínuo.',
        steps: [
          {
            stepNumber: '01',
            title: 'Pré-consulta',
            description: 'Envio de informações iniciais para otimizar o tempo do encontro.',
          },
          {
            stepNumber: '02',
            title: 'Consulta detalhada',
            description: 'Avaliação completa de hábitos, preferências e objetivos.',
          },
          {
            stepNumber: '03',
            title: 'Plano personalizado',
            description: 'Entrega do guia alimentar completo e recomendações práticas.',
          },
          {
            stepNumber: '04',
            title: 'Evolução assistida',
            description: 'Retornos estratégicos para refinar metas e celebrar avanços.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'O acompanhamento serve apenas para quem busca emagrecimento?',
            answer:
              'Não. Atendemos objetivos de energia, saúde digestiva, ganho de massa magra, nutrição esportiva e reeducação alimentar.',
          },
          {
            question: 'Preciso cozinhar todos os dias?',
            answer:
              'Adaptamos o planejamento para quem cozinha, para quem usa marmitas semanais ou para quem faz refeições fora de casa.',
          },
          {
            question: 'Como funciona o atendimento online?',
            answer:
              'Realizamos a consulta por vídeo com a mesma estrutura, envio digital dos materiais e suporte combinado.',
          },
        ],
      },
      closingSection: {
        headline: 'Transforme sua relação com a alimentação junto à {{EMPRESA}}.',
        description: 'Solicite disponibilidade para sua próxima consulta nutricional.',
        ctaLabel: 'Agendar consulta',
      },
      footer: {
        tagline: '{{EMPRESA}} · Nutrição Clínica, Comportamental e Esportiva.',
        illustrativeContact: {
          locationLabel: 'Localização configurada para o lançamento do site',
          scheduleLabel: 'Consultas presenciais e online com hora marcada',
          channelLabel: 'Atendimento via WhatsApp da clínica',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Design puro em branco-algodão e verde-erva, valorizando clareza nutricional e navegação imediata.',
      highlights: ['Tipografia leve e direta', 'Lista limpa de atendimentos', 'Zero distrações visuais'],
      palette: {
        pageBg: '#FFFFFF',
        surfaceBg: '#F7FAF7',
        surfaceAltBg: '#EFF5EF',
        textPrimary: '#18241C',
        textSecondary: '#47594D',
        textMuted: '#6F8074',
        accentBg: '#2E6F4E',
        accentText: '#265E42',
        accentBorder: '#C7DEC9',
        accentSoftBg: '#EBF4EC',
        borderSubtle: '#E3EBE4',
        heroBg: '#FFFFFF',
        heroText: '#18241C',
        heroSubtext: '#4D5E52',
        footerBg: '#F7FAF7',
        footerText: '#18241C',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'nutri-plan',
        alt: 'Visual minimalista de nutrição da {{EMPRESA}}',
        caption: 'Alimentação Simples',
        accentHex: '#2E6F4E',
        secondaryHex: '#B7D3BE',
        surfaceHex: '#F7FAF7',
        tone: 'light',
        variant: 3,
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Nutrição simples, natural e adaptada à sua vida.',
        subheadline:
          'Consultas nutricionais e planejamento alimentar claro na {{EMPRESA}}, presencialmente ou online.',
        primaryCta: 'Marcar consulta',
        visual: {
          kind: 'photo',
          src: NUTRITION_PHOTO,
          alt: 'Alimentos naturais frescos para nutrição na {{EMPRESA}}',
          caption: 'Comida de Verdade',
          accentHex: '#2E6F4E',
          secondaryHex: '#A7C7B0',
          surfaceHex: '#F7FAF7',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Sobre',
        headline: 'Menos regras rígidas, mais clareza para escolher bem todos os dias.',
        paragraphs: [
          'A {{EMPRESA}} acredita em orientações alimentares objetivas, que respeitam o tempo de quem trabalha, estuda e busca saúde sem complicação.',
        ],
        illustrativeNote:
          'Nota demonstrativa: informações profissionais completas e endereço serão configurados na publicação oficial da {{EMPRESA}}.',
        visual: {
          kind: 'nutri-botanical',
          alt: 'Forma botânica minimalista',
          caption: 'Saúde Natural',
          accentHex: '#2E6F4E',
          secondaryHex: '#D1E3D5',
          surfaceHex: '#F7FAF7',
          tone: 'light',
          variant: 2,
        },
      },
      servicesSection: {
        title: 'Serviços',
        subtitle: 'Frentes de atendimento da {{EMPRESA}}.',
        items: [
          {
            id: 'nm1',
            name: 'Consulta Nutricional',
            description: 'Avaliação completa e plano alimentar individualizado.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'nm2',
            name: 'Reeducação Alimentar',
            description: 'Hábitos práticos e sustentáveis sem restrições extremas.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'nm3',
            name: 'Nutrição Esportiva',
            description: 'Alimentação ajustada à rotina de treinos e recuperação.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'nm4',
            name: 'Acompanhamento Online',
            description: 'Consultas por vídeo com suporte digital organizado.',
            ctaLabel: 'Agendar',
          },
        ],
      },
      differentialsSection: {
        title: 'Essencial da prática',
        subtitle: 'Clareza do primeiro contato ao retorno.',
        items: [
          {
            id: 'ndm1',
            title: 'Cardápio possível',
            description: 'Montado com alimentos do seu cotidiano.',
          },
          {
            id: 'ndm2',
            title: 'Substituições claras',
            description: 'Flexibilidade para dias corridos e refeições fora.',
          },
          {
            id: 'ndm3',
            title: 'Atendimento pontual',
            description: 'Organização e respeito ao seu tempo.',
          },
          {
            id: 'ndm4',
            title: 'Comunicação direta',
            description: 'Orientações fáceis de consultar e aplicar.',
          },
        ],
      },
      gallerySection: {
        title: 'Referências visuais',
        subtitle: 'Estética limpa e natural da {{EMPRESA}}.',
        items: [
          {
            id: 'nmg1',
            title: 'Seleção orgânica',
            subtitle: 'Equilíbrio de cores e nutrientes',
            visual: {
              kind: 'photo',
              src: NUTRITION_PHOTO,
              alt: 'Mesa com salada fresca e frutas cítricas',
              accentHex: '#2E6F4E',
              secondaryHex: '#C1D9C6',
              surfaceHex: '#F7FAF7',
              tone: 'light',
              objectPosition: 'left top',
            },
          },
          {
            id: 'nmg2',
            title: 'Organização alimentar',
            subtitle: 'Planejamento leve para toda a semana',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=85',
              alt: 'Ilustração minimalista de planejamento alimentar',
              accentHex: '#2E6F4E',
              secondaryHex: '#D8E7DB',
              surfaceHex: '#EFF5EF',
              tone: 'light',
              variant: 1,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona',
        subtitle: 'Três etapas objetivas.',
        steps: [
          {
            stepNumber: '01',
            title: 'Agende seu horário',
            description: 'Escolha atendimento presencial ou online.',
          },
          {
            stepNumber: '02',
            title: 'Realize a consulta',
            description: 'Alinhamos rotina, preferências e objetivos.',
          },
          {
            stepNumber: '03',
            title: 'Receba seu plano',
            description: 'Aplique orientações práticas com acompanhamento.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'O atendimento online funciona bem?',
            answer: 'Sim, segue a mesma metodologia de avaliação e envio do plano personalizado.',
          },
          {
            question: 'Vou receber lista de substituições?',
            answer: 'Sim, todo planejamento inclui opções de troca para facilitar o dia a dia.',
          },
          {
            question: 'Como agendar na {{EMPRESA}}?',
            answer: 'Clique no botão de contato para verificar datas livres.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende sua consulta na {{EMPRESA}}.',
        description: 'Comece um planejamento alimentar adaptado ao seu ritmo.',
        ctaLabel: 'Solicitar horário',
      },
      footer: {
        tagline: '{{EMPRESA}} · Nutrição e Qualidade de Vida.',
        illustrativeContact: {
          locationLabel: 'Consultório e atendimento online (ilustrativo)',
          scheduleLabel: 'Agendamento prévio',
          channelLabel: 'Contato direto configurável',
        },
      },
    },
  },
};

export default bundle;
