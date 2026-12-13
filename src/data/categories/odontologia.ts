import { CategoryBundle } from '../../types/simulator';

import DENTAL_PHOTO_ASSET from '../../assets/images/dental_clinic_interior_1797190933945.jpg.asset.json';
const DENTAL_PHOTO = DENTAL_PHOTO_ASSET.url;
const DENTAL_PHOTO_DETAIL_2 = 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=85';

const bundle: CategoryBundle = {
  id: 'odontologia',
  name: 'Odontologia',
  segmentTag: 'Saúde Bucal e Estética Dental',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Branco luminoso e azul clínico contemporâneo com fotografia real de consultório odontológico e agendamento claro.',
      highlights: ['Consultório real em alta definição', 'Especialidades de estética a implantes', 'Linguagem acolhedora e segura'],
      palette: {
        pageBg: '#F9FBFD',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EFF6FB',
        textPrimary: '#0D2137',
        textSecondary: '#364F6B',
        textMuted: '#657D95',
        accentBg: '#1D5FA7',
        accentText: '#195494',
        accentBorder: '#BFDBFE',
        accentSoftBg: '#E6F0FA',
        borderSubtle: '#E1EAF2',
        heroBg: '#F2F7FB',
        heroText: '#0D2137',
        heroSubtext: '#425A73',
        footerBg: '#0B1D33',
        footerText: '#F0F5FA',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: DENTAL_PHOTO,
        alt: 'Consultório odontológico contemporâneo da {{EMPRESA}}',
        caption: 'Clínica & Sorriso',
        accentHex: '#1D5FA7',
        secondaryHex: '#93C5FD',
        surfaceHex: '#EFF6FB',
        tone: 'light',
      },
      hero: {
        kicker: '{{EMPRESA}} · Odontologia Integrada',
        headline: 'Saúde bucal, tecnologia clínica e cuidado gentil com o seu sorriso.',
        subheadline:
          'Na {{EMPRESA}}, cada avaliação odontológica une planejamento detalhado, prevenção, ortodontia, implantes e estética dental em ambiente acolhedor.',
        primaryCta: 'Agendar avaliação odontológica',
        secondaryCta: 'Conhecer tratamentos',
        visual: {
          kind: 'photo',
          src: DENTAL_PHOTO,
          alt: 'Consultório odontológico iluminado e moderno da {{EMPRESA}}',
          caption: 'Estrutura Clínica · {{EMPRESA}}',
          accentHex: '#1D5FA7',
          secondaryHex: '#60A5FA',
          surfaceHex: '#EFF6FB',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'A Clínica',
        headline: 'Odontologia planejada para oferecer conforto, clareza e previsibilidade.',
        paragraphs: [
          'A {{EMPRESA}} foi concebida para transformar a ida ao dentista em uma experiência serena, com explicações transparentes sobre cada etapa do cuidado bucal.',
          'Da prevenção periódica à reabilitação com implantes e estética, priorizamos o bem-estar do paciente e a preservação da estrutura natural.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: número do CRO, equipe clínica e endereço real serão inseridos na versão final da {{EMPRESA}}.',
        visual: {
          kind: 'odonto-align',
          alt: 'Planejamento de alinhamento e estética dental',
          caption: 'Planejamento Digital e Clínico',
          accentHex: '#1D5FA7',
          secondaryHex: '#93C5FD',
          surfaceHex: '#F0F7FC',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Tratamentos odontológicos',
        subtitle: 'Cuidado completo para prevenção, função e estética na {{EMPRESA}}.',
        items: [
          {
            id: 'avaliacao-limpeza',
            name: 'Avaliação e Profilaxia (Limpeza)',
            description:
              'Check-up odontológico completo, remoção de placa e tártaro e orientações preventivas personalizadas.',
            highlight: 'Prevenção periódica',
            ctaLabel: 'Agendar avaliação',
          },
          {
            id: 'ortodontia',
            name: 'Ortodontia e Alinhamento',
            description:
              'Correção funcional da mordida e alinhamento dentário com aparelhos convencionais ou alinhadores.',
            highlight: 'Função e harmonia',
            ctaLabel: 'Consultar horários',
          },
          {
            id: 'implantes',
            name: 'Implantes e Reabilitação Oral',
            description:
              'Planejamento reabilitador para repor dentes perdidos devolvendo segurança mastigatória e naturalidade.',
            highlight: 'Planejamento individual',
            ctaLabel: 'Solicitar avaliação',
          },
          {
            id: 'clareamento',
            name: 'Clareamento e Estética Dental',
            description:
              'Protocolos supervisionados de clareamento e restaurações estéticas respeitando a cor e proporção natural.',
            highlight: 'Harmonia do sorriso',
            ctaLabel: 'Agendar consulta',
          },
        ],
      },
      differentialsSection: {
        title: 'Padrão de atendimento {{EMPRESA}}',
        subtitle: 'Cuidado técnico e atenção ao conforto durante todo o tratamento.',
        items: [
          {
            id: 'od1',
            title: 'Explicação clara do plano',
            description: 'Apresentação transparente das prioridades clínicas antes de iniciar qualquer procedimento.',
          },
          {
            id: 'od2',
            title: 'Biossegurança rigorosa',
            description: 'Esterilização controlada e ambientes preparados conforme protocolos sanitários.',
          },
          {
            id: 'od3',
            title: 'Atendimento gentil',
            description: 'Ritmo respeitoso e atenção especial a pacientes com sensibilidade ou receio.',
          },
          {
            id: 'od4',
            title: 'Visão integrada',
            description: 'Prevenção, função mastigatória e estética avaliadas em conjunto.',
          },
        ],
      },
      gallerySection: {
        title: 'Consultório e tecnologia',
        subtitle: 'Visualização da proposta espacial e estética da {{EMPRESA}}.',
        items: [
          {
            id: 'odg1',
            title: 'Sala clínica iluminada',
            subtitle: 'Arquitetura leve com luz natural e ergonomia',
            visual: {
              kind: 'photo',
              src: DENTAL_PHOTO,
              alt: 'Sala odontológica moderna com luz natural',
              accentHex: '#1D5FA7',
              secondaryHex: '#93C5FD',
              surfaceHex: '#EFF6FB',
              tone: 'light',
              objectPosition: 'right center',
            },
          },
          {
            id: 'odg2',
            title: 'Recepção tranquila',
            subtitle: 'Conforto e acolhimento desde a chegada',
            visual: {
              kind: 'photo',
              src: DENTAL_PHOTO_DETAIL_2,
              alt: 'Recepção de clínica odontológica com madeira e branco',
              accentHex: '#1D5FA7',
              secondaryHex: '#BAE6FD',
              surfaceHex: '#F2F7FB',
              tone: 'light',
              objectPosition: 'left center',
            },
          },
          {
            id: 'odg3',
            title: 'Arquitetura do sorriso',
            subtitle: 'Proporção e naturalidade no planejamento estético',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=85',
              alt: 'Estudo visual de harmonia dental',
              accentHex: '#1D5FA7',
              secondaryHex: '#60A5FA',
              surfaceHex: '#EFF6FB',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'odg4',
            title: 'Precisão ortodôntica',
            subtitle: 'Acompanhamento gradual de alinhamento e oclusão',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=85',
              alt: 'Estudo de alinhamento dentário',
              accentHex: '#0369A1',
              secondaryHex: '#93C5FD',
              surfaceHex: '#F0F9FF',
              tone: 'light',
              variant: 3,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona seu atendimento',
        subtitle: 'Do primeiro check-up ao acompanhamento preventivo.',
        steps: [
          {
            stepNumber: '01',
            title: 'Agendamento',
            description: 'Escolha o melhor horário para sua avaliação odontológica inicial.',
          },
          {
            stepNumber: '02',
            title: 'Avaliação completa',
            description: 'Exame clínico detalhado e conversa sobre suas queixas ou desejos estéticos.',
          },
          {
            stepNumber: '03',
            title: 'Plano de cuidado',
            description: 'Apresentação das etapas recomendadas, cronograma e orientações claras.',
          },
          {
            stepNumber: '04',
            title: 'Manutenção preventiva',
            description: 'Retornos periódicos para preservar saúde gengival e restaurações.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Com que frequência devo fazer limpeza e avaliação na {{EMPRESA}}?',
            answer:
              'A periodicidade preventiva é definida individualmente na consulta clínica conforme a saúde gengival e histórico de cada paciente.',
          },
          {
            question: 'O clareamento dental causa sensibilidade?',
            answer:
              'Realizamos avaliação prévia para escolher a concentração e técnica adequadas, minimizando desconfortos.',
          },
          {
            question: 'Como saber se meu caso é indicado para implante ou alinhador?',
            answer:
              'Na avaliação odontológica analisamos exames e condições clínicas para indicar a opção mais segura e adequada.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende sua avaliação odontológica na {{EMPRESA}}.',
        description: 'Converse com nossa equipe e escolha o melhor horário para cuidar do seu sorriso.',
        ctaLabel: 'Agendar avaliação',
      },
      footer: {
        tagline: '{{EMPRESA}} · Odontologia Preventiva, Reabilitação e Estética.',
        illustrativeContact: {
          locationLabel: 'Clínica configurada com endereço oficial na publicação',
          scheduleLabel: 'Atendimento com hora marcada',
          channelLabel: 'Agendamentos diretos via WhatsApp',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Atmosfera de clínica-atelier em branco-pérola, azul-ardósia profundo e champagne metálico com arquitetura impecável.',
      highlights: ['Estética clínica de alto padrão', 'Fotografia arquitetônica imersiva', 'Foco em estética e reabilitação'],
      palette: {
        pageBg: '#FAF9F7',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#0E1F33',
        textPrimary: '#0E1D2F',
        textSecondary: '#394B5E',
        textMuted: '#6A7A8B',
        accentBg: '#163A63',
        accentText: '#163A63',
        accentBorder: '#CBD5E1',
        accentSoftBg: '#ECF2F8',
        borderSubtle: '#E4E2DC',
        heroBg: '#0B1A2B',
        heroText: '#FAF9F6',
        heroSubtext: '#CCD6E2',
        footerBg: '#08121E',
        footerText: '#E8ECF1',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'odonto-smile',
        alt: 'Visual sofisticado de estética dental da {{EMPRESA}}',
        caption: 'Precisão & Harmonia',
        accentHex: '#93C5FD',
        secondaryHex: '#163A63',
        surfaceHex: '#0B1A2B',
        tone: 'dark',
        variant: 2,
      },
      hero: {
        kicker: '{{EMPRESA}} · Odontologia & Estética Facial',
        headline: 'Odontologia de precisão em um ambiente pensado para tranquilidade.',
        subheadline:
          'Na {{EMPRESA}}, prevenção, ortodontia, implantes e estética dental caminham juntos com planejamento criterioso e atendimento personalizado.',
        primaryCta: 'Agendar consulta',
        secondaryCta: 'Explorar especialidades',
        visual: {
          kind: 'photo',
          src: DENTAL_PHOTO,
          alt: 'Interior arquitetônico sereno da clínica {{EMPRESA}}',
          caption: 'Suite Clínica · {{EMPRESA}}',
          accentHex: '#93C5FD',
          secondaryHex: '#163A63',
          surfaceHex: '#0B1A2B',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Filosofia Clínica',
        headline: 'Naturalidade, saúde gengival e funcionalidade em equilíbrio.',
        paragraphs: [
          'Acreditamos em uma odontologia conservadora e bem planejada, onde cada intervenção respeita a harmonia do rosto e a saúde de longo prazo dos dentes.',
          'Da primeira avaliação ao acompanhamento preventivo, a {{EMPRESA}} oferece atenção dedicada e ambiente sereno.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: responsável técnico, CRO e localização oficial serão configurados na publicação da {{EMPRESA}}.',
        visual: {
          kind: 'odonto-smile',
          alt: 'Estudo harmônico de sorriso',
          caption: 'Estética Conservadora',
          accentHex: '#163A63',
          secondaryHex: '#C9B38C',
          surfaceHex: '#F2F5F8',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Especialidades da {{EMPRESA}}',
        subtitle: 'Tratamentos integrados do preventivo à reabilitação complexa.',
        items: [
          {
            id: 'op1',
            name: 'Avaliação Diagnóstica e Profilaxia',
            description:
              'Check-up detalhado, limpeza ultrassônica e orientação preventiva para manter saúde bucal contínua.',
            highlight: 'Base clínica',
            ctaLabel: 'Agendar check-up',
          },
          {
            id: 'op2',
            name: 'Estética Dental e Clareamento',
            description:
              'Clareamento supervisionado, resinas e porcelanas planejadas com proporção e textura naturais.',
            highlight: 'Sorriso harmônico',
            ctaLabel: 'Solicitar avaliação',
          },
          {
            id: 'op3',
            name: 'Ortodontia e Alinhadores',
            description:
              'Movimentação dentária planejada para corrigir encaixe oclusal e alinhamento com discrição.',
            highlight: 'Planejamento digital',
            ctaLabel: 'Consultar agenda',
          },
          {
            id: 'op4',
            name: 'Implantodontia e Prótese',
            description:
              'Reabilitação funcional e estética com planejamento cuidadoso de suporte ósseo e gengival.',
            highlight: 'Reabilitação oral',
            ctaLabel: 'Agendar consulta',
          },
        ],
      },
      differentialsSection: {
        title: 'Excelência em cada detalhe',
        subtitle: 'Cuidado pensado para oferecer tranquilidade ao paciente.',
        items: [
          {
            id: 'odp1',
            title: 'Ambiente acolhedor',
            description: 'Consultório iluminado, silencioso e sem o clima impessoal de clínicas tradicionais.',
          },
          {
            id: 'odp2',
            title: 'Planejamento transparente',
            description: 'Explicação visual e clara sobre etapas, materiais e cuidados necessários.',
          },
          {
            id: 'odp3',
            title: 'Atenção à prevenção',
            description: 'Preservação da estrutura dental sadia como prioridade em todas as condutas.',
          },
          {
            id: 'odp4',
            title: 'Pontualidade e reserva',
            description: 'Agenda organizada para atendimento calmo e dedicado.',
          },
        ],
      },
      gallerySection: {
        title: 'Espaços e estética clínica',
        subtitle: 'Mostra visual ilustrativa da {{EMPRESA}}.',
        items: [
          {
            id: 'opg1',
            title: 'Consultório principal',
            subtitle: 'Arquitetura curva e luz natural difusa',
            visual: {
              kind: 'photo',
              src: DENTAL_PHOTO,
              alt: 'Consultório principal da {{EMPRESA}}',
              accentHex: '#93C5FD',
              secondaryHex: '#0E1F33',
              surfaceHex: '#0B1A2B',
              tone: 'dark',
              objectPosition: 'center',
            },
          },
          {
            id: 'opg2',
            title: 'Planejamento de alinhamento',
            subtitle: 'Simetria e oclusão funcional',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=85',
              alt: 'Ilustração de precisão ortodôntica',
              accentHex: '#60A5FA',
              secondaryHex: '#163A63',
              surfaceHex: '#0E1F33',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'opg3',
            title: 'Harmonia dental',
            subtitle: 'Proporções pensadas para naturalidade',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=85',
              alt: 'Estudo de proporção do sorriso',
              accentHex: '#163A63',
              secondaryHex: '#C9B38C',
              surfaceHex: '#F2F5F8',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'opg4',
            title: 'Sala de recepção',
            subtitle: 'Conforto silencioso antes do atendimento',
            visual: {
              kind: 'photo',
              src: DENTAL_PHOTO,
              alt: 'Área de espera em tons claros e madeira',
              accentHex: '#163A63',
              secondaryHex: '#93C5FD',
              surfaceHex: '#FAF9F7',
              tone: 'light',
              objectPosition: 'left bottom',
            },
          },
        ],
      },
      processSection: {
        title: 'Jornada do paciente',
        subtitle: 'Organização em quatro etapas.',
        steps: [
          {
            stepNumber: '01',
            title: 'Recepção e escuta',
            description: 'Compreensão das prioridades estéticas e funcionais.',
          },
          {
            stepNumber: '02',
            title: 'Diagnóstico clínico',
            description: 'Avaliação completa com solicitação de exames quando indicado.',
          },
          {
            stepNumber: '03',
            title: 'Plano integrado',
            description: 'Definição das etapas de tratamento em ordem lógica.',
          },
          {
            stepNumber: '04',
            title: 'Acompanhamento contínuo',
            description: 'Visitas preventivas para longevidade do resultado.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas comuns',
        items: [
          {
            question: 'Posso realizar avaliação mesmo sem sentir dor?',
            answer:
              'Sim, a avaliação preventiva periódica permite identificar pequenas alterações antes que evoluam para quadros mais complexos.',
          },
          {
            question: 'Quais formas de estética dental existem na {{EMPRESA}}?',
            answer:
              'Trabalhamos desde clareamento e ajustes conservadores até reabilitações estéticas completas, conforme indicação clínica.',
          },
          {
            question: 'Como agendar horário?',
            answer: 'Clique em Agendar consulta para solicitar atendimento direto.',
          },
        ],
      },
      closingSection: {
        headline: 'Cuide do seu sorriso com a {{EMPRESA}}.',
        description: 'Agende sua avaliação odontológica e conheça nossa estrutura.',
        ctaLabel: 'Agendar avaliação',
      },
      footer: {
        tagline: '{{EMPRESA}} · Odontologia de Precisão e Estética Dental.',
        illustrativeContact: {
          locationLabel: 'Localização inserida na entrega oficial do projeto',
          scheduleLabel: 'Atendimento exclusivo com hora marcada',
          channelLabel: 'Contato direto via WhatsApp',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Branco clínico puro e azul suave em layout limpo, transmitindo higiene, leveza e confiança imediata.',
      highlights: ['Pureza visual em branco e azul', 'Serviços organizados por tema', 'Agendamento direto sem barreiras'],
      palette: {
        pageBg: '#FFFFFF',
        surfaceBg: '#F7FAFD',
        surfaceAltBg: '#EEF5FB',
        textPrimary: '#0F2438',
        textSecondary: '#415A70',
        textMuted: '#6D8396',
        accentBg: '#0284C7',
        accentText: '#0369A1',
        accentBorder: '#BAE6FD',
        accentSoftBg: '#E0F2FE',
        borderSubtle: '#E2ECF4',
        heroBg: '#FFFFFF',
        heroText: '#0F2438',
        heroSubtext: '#476075',
        footerBg: '#F7FAFD',
        footerText: '#0F2438',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'odonto-align',
        alt: 'Visual minimalista odontológico da {{EMPRESA}}',
        caption: 'Saúde & Clareza',
        accentHex: '#0284C7',
        secondaryHex: '#BAE6FD',
        surfaceHex: '#F7FAFD',
        tone: 'light',
        variant: 3,
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Odontologia clara, tranquila e focada na saúde do seu sorriso.',
        subheadline:
          'Prevenção, limpeza, ortodontia, implantes e estética dental na {{EMPRESA}}.',
        primaryCta: 'Agendar avaliação',
        visual: {
          kind: 'photo',
          src: DENTAL_PHOTO,
          alt: 'Consultório branco e iluminado da {{EMPRESA}}',
          caption: 'Ambiente {{EMPRESA}}',
          accentHex: '#0284C7',
          secondaryHex: '#93C5FD',
          surfaceHex: '#F7FAFD',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Sobre',
        headline: 'Cuidado odontológico sem pressa e com explicações simples.',
        paragraphs: [
          'A {{EMPRESA}} prioriza atendimento acolhedor, higienização impecável e planos de tratamento objetivos.',
        ],
        illustrativeNote:
          'Demonstração ilustrativa: número do CRO e endereço real serão adicionados na publicação da {{EMPRESA}}.',
        visual: {
          kind: 'odonto-align',
          alt: 'Alinhamento minimalista',
          caption: 'Prevenção e Precisão',
          accentHex: '#0284C7',
          secondaryHex: '#BAE6FD',
          surfaceHex: '#EEF5FB',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Especialidades',
        subtitle: 'Tratamentos disponíveis na {{EMPRESA}}.',
        items: [
          {
            id: 'om1',
            name: 'Avaliação e Limpeza',
            description: 'Check-up preventivo e profilaxia completa.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'om2',
            name: 'Ortodontia',
            description: 'Alinhamento dentário e correção da mordida.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'om3',
            name: 'Implantes Dentários',
            description: 'Reposição segura e funcional de dentes.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'om4',
            name: 'Clareamento e Estética',
            description: 'Estética dental com foco em naturalidade.',
            ctaLabel: 'Agendar',
          },
        ],
      },
      differentialsSection: {
        title: 'Cuidados da clínica',
        subtitle: 'Simplicidade e rigor sanitário.',
        items: [
          {
            id: 'odm1',
            title: 'Atendimento pontual',
            description: 'Organização de agenda para evitar esperas.',
          },
          {
            id: 'odm2',
            title: 'Ambiente sereno',
            description: 'Consultório claro, limpo e acolhedor.',
          },
          {
            id: 'odm3',
            title: 'Transparência',
            description: 'Orçamento e etapas explicados antes de começar.',
          },
          {
            id: 'odm4',
            title: 'Prevenção contínua',
            description: 'Acompanhamento regular para manter o sorriso saudável.',
          },
        ],
      },
      gallerySection: {
        title: 'Espaço',
        subtitle: 'Estética limpa da {{EMPRESA}}.',
        items: [
          {
            id: 'omg1',
            title: 'Sala de atendimento',
            subtitle: 'Luz natural e conforto ergonômico',
            visual: {
              kind: 'photo',
              src: DENTAL_PHOTO,
              alt: 'Consultório odontológico iluminado',
              accentHex: '#0284C7',
              secondaryHex: '#BAE6FD',
              surfaceHex: '#F7FAFD',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'omg2',
            title: 'Harmonia do sorriso',
            subtitle: 'Planejamento estético e funcional',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=85',
              alt: 'Ilustração minimalista de sorriso',
              accentHex: '#0284C7',
              secondaryHex: '#7DD3FC',
              surfaceHex: '#EEF5FB',
              tone: 'light',
              variant: 2,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona',
        subtitle: 'Três passos simples.',
        steps: [
          {
            stepNumber: '01',
            title: 'Marque a avaliação',
            description: 'Escolha o dia e horário mais convenientes.',
          },
          {
            stepNumber: '02',
            title: 'Receba o diagnóstico',
            description: 'Entenda as opções de cuidado para o seu caso.',
          },
          {
            stepNumber: '03',
            title: 'Inicie o tratamento',
            description: 'Acompanhamento tranquilo e preventivo.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como agendar avaliação na {{EMPRESA}}?',
            answer: 'Clique no botão de agendamento para solicitar um horário.',
          },
          {
            question: 'Vocês fazem limpeza e clareamento?',
            answer: 'Sim, oferecemos profilaxia preventiva e clareamento supervisionado.',
          },
          {
            question: 'Atendem emergências ou revisões?',
            answer: 'Consulte a disponibilidade do dia diretamente com a recepção.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende sua consulta na {{EMPRESA}}.',
        description: 'Estamos à disposição para cuidar da sua saúde bucal.',
        ctaLabel: 'Solicitar horário',
      },
      footer: {
        tagline: '{{EMPRESA}} · Odontologia.',
        illustrativeContact: {
          locationLabel: 'Endereço ilustrativo · CRO configurado na publicação',
          scheduleLabel: 'Hora marcada',
          channelLabel: 'Atendimento via WhatsApp',
        },
      },
    },
  },
};

export default bundle;
