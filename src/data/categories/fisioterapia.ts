import { CategoryBundle } from '../../types/simulator';

import FISIO_PHOTO_ASSET from '../../assets/images/fisio_rehab_studio_1797196175700.jpg.asset.json';
const FISIO_PHOTO = FISIO_PHOTO_ASSET.url;
const FISIO_MOVEMENT_PHOTO = 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=85';
const FISIO_CLINIC_PHOTO = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85';
const FISIO_RECOVERY_PHOTO = 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=85';

const bundle: CategoryBundle = {
  id: 'fisioterapia',
  name: 'Fisioterapia',
  segmentTag: 'Saúde e Reabilitação',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Composição contemporânea em azul clínico e branco luminoso, com foco em clareza funcional e agendamento ágil.',
      highlights: ['Estrutura funcional clara', 'Blocos de especialidades', 'Fluxo direto de agendamento'],
      palette: {
        pageBg: '#F8FAFC',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EFF6FF',
        textPrimary: '#0F172A',
        textSecondary: '#334155',
        textMuted: '#64748B',
        accentBg: '#1D4ED8',
        accentText: '#1D4ED8',
        accentBorder: '#BFDBFE',
        accentSoftBg: '#DBEAFE',
        borderSubtle: '#E2E8F0',
        heroBg: '#F1F5F9',
        heroText: '#0F172A',
        heroSubtext: '#475569',
        footerBg: '#0F172A',
        footerText: '#F8FAFC',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: FISIO_PHOTO,
        alt: 'Estúdio moderno de fisioterapia e reabilitação da {{EMPRESA}}',
        caption: 'Movimento e Biomecânica',
        accentHex: '#1D4ED8',
        secondaryHex: '#38BDF8',
        surfaceHex: '#EFF6FF',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Fisioterapia e Movimento',
        headline: 'Cuidado fisioterapêutico para retomar sua rotina com segurança.',
        subheadline:
          'Na {{EMPRESA}}, cada plano de atendimento parte de uma avaliação funcional individualizada para cuidar da sua mobilidade e qualidade de vida.',
        primaryCta: 'Agendar avaliação',
        secondaryCta: 'Conhecer especialidades',
        visual: {
          kind: 'photo',
          src: FISIO_PHOTO,
          alt: 'Fisioterapeuta acompanhando movimento funcional em estúdio iluminado da {{EMPRESA}}',
          caption: 'Avaliação Funcional Personalizada · {{EMPRESA}}',
          accentHex: '#1D4ED8',
          secondaryHex: '#0EA5E9',
          surfaceHex: '#E0F2FE',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Apresentação',
        headline: 'Atenção clínica centrada no seu ritmo de recuperação.',
        paragraphs: [
          'A {{EMPRESA}} foi estruturada para oferecer atendimento fisioterapêutico organizado, acolhedor e alinhado às necessidades específicas de cada pessoa.',
          'Cada sessão combina escuta atenta, análise de movimento e exercícios orientados para fortalecer articulações, aliviar sobrecargas e construir autonomia no dia a dia.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: os textos, especialidades e horários finais são personalizados conforme os dados reais da {{EMPRESA}}.',
        visual: {
          kind: 'fisio-studio',
          alt: 'Ambiente clínico iluminado para fisioterapia na {{EMPRESA}}',
          caption: 'Espaço de Atendimento Funcional',
          accentHex: '#2563EB',
          secondaryHex: '#93C5FD',
          surfaceHex: '#F0F9FF',
          tone: 'light',
          variant: 2,
        },
      },
      servicesSection: {
        title: 'Especialidades e atendimentos',
        subtitle: 'Protocolos adaptados aos objetivos funcionais de cada paciente na {{EMPRESA}}.',
        items: [
          {
            id: 'ortopedica',
            name: 'Fisioterapia Ortopédica',
            description:
              'Atendimento voltado para disfunções musculoesqueléticas, coluna, joelhos, ombros e recuperação pós-operatória.',
            highlight: 'Avaliação postural e muscular',
            ctaLabel: 'Solicitar horário',
          },
          {
            id: 'esportiva',
            name: 'Fisioterapia Esportiva',
            description:
              'Prevenção de sobrecargas e reabilitação gradual para praticantes recreativos e atletas retornarem aos treinos.',
            highlight: 'Controle de carga e gesto motor',
            ctaLabel: 'Consultar atendimento',
          },
          {
            id: 'reabilitacao',
            name: 'Reabilitação Funcional',
            description:
              'Sequência progressiva de exercícios terapêuticos para ganho de estabilidade, amplitude de movimento e força.',
            highlight: 'Acompanhamento contínuo',
            ctaLabel: 'Agendar avaliação',
          },
          {
            id: 'avaliacao',
            name: 'Avaliação Funcional do Movimento',
            description:
              'Mapeamento detalhado de mobilidade e padrões posturais para orientar condutas personalizadas.',
            highlight: 'Plano sob medida',
            ctaLabel: 'Agendar consulta',
          },
        ],
      },
      differentialsSection: {
        title: 'Como a {{EMPRESA}} organiza seu cuidado',
        subtitle: 'Pilares pensados para oferecer previsibilidade e conforto em cada etapa.',
        items: [
          {
            id: 'individual',
            title: 'Atendimento individualizado',
            description: 'Sessões conduzidas com acompanhamento direto, respeitando limites e metas de cada pessoa.',
          },
          {
            id: 'clareza',
            title: 'Plano de evolução transparente',
            description: 'Explicação clara dos objetivos de cada fase da reabilitação e orientações práticas para casa.',
          },
          {
            id: 'ambiente',
            title: 'Ambiente organizado e sereno',
            description: 'Espaço preparado para conforto físico, higienização rigorosa e recursos adequados ao movimento.',
          },
          {
            id: 'prevencao',
            title: 'Foco em autonomia e prevenção',
            description: 'Além do alívio de desconfortos, o trabalho prioriza hábitos corporais sustentáveis no longo prazo.',
          },
        ],
      },
      gallerySection: {
        title: 'Estrutura e rotina clínica',
        subtitle: 'Visualização ilustrativa dos ambientes e áreas de trabalho da {{EMPRESA}}.',
        items: [
          {
            id: 'g1',
            title: 'Sala de avaliação funcional',
            subtitle: 'Espaço reservado para anamnese e testes de mobilidade',
            visual: {
              kind: 'photo',
              src: FISIO_PHOTO,
              alt: 'Sala de avaliação funcional e movimento da {{EMPRESA}}',
              accentHex: '#1D4ED8',
              secondaryHex: '#60A5FA',
              surfaceHex: '#EFF6FF',
              tone: 'light',
              objectPosition: 'left center',
            },
          },
          {
            id: 'g2',
            title: 'Área de cinesioterapia',
            subtitle: 'Recursos para fortalecimento e recuperação articular',
            visual: {
              kind: 'photo',
              src: FISIO_MOVEMENT_PHOTO,
              alt: 'Sessão de exercícios orientados e reabilitação funcional na {{EMPRESA}}',
              accentHex: '#0284C7',
              secondaryHex: '#BAE6FD',
              surfaceHex: '#F0F9FF',
              tone: 'light',
              objectPosition: 'right center',
            },
          },
          {
            id: 'g3',
            title: 'Terapia manual e alívio de tensões',
            subtitle: 'Atendimento direcionado à mobilidade tecidual',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1600&q=85',
              alt: 'Representação de terapia manual',
              accentHex: '#1E40AF',
              secondaryHex: '#93C5FD',
              surfaceHex: '#F8FAFC',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'g4',
            title: 'Reabilitação esportiva',
            subtitle: 'Progressão gradual de gestos e estabilidade',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1600&q=85',
              alt: 'Representação de reabilitação esportiva',
              accentHex: '#0369A1',
              secondaryHex: '#7DD3FC',
              surfaceHex: '#ECFEFF',
              tone: 'light',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona o atendimento',
        subtitle: 'Um percurso simples do primeiro contato ao acompanhamento contínuo.',
        steps: [
          {
            stepNumber: '01',
            title: 'Contato inicial',
            description: 'Você informa sua demanda principal e escolhe o melhor horário para a primeira visita.',
          },
          {
            stepNumber: '02',
            title: 'Avaliação funcional',
            description: 'Conversa detalhada sobre histórico e testes de movimento para compreender a origem do desconforto.',
          },
          {
            stepNumber: '03',
            title: 'Plano personalizado',
            description: 'Definição conjunta da frequência de sessões e estratégias de recuperação.',
          },
          {
            stepNumber: '04',
            title: 'Acompanhamento evolutivo',
            description: 'Reavaliações periódicas e orientações de manutenção para preservar sua mobilidade.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como funciona a primeira avaliação na {{EMPRESA}}?',
            answer:
              'A primeira sessão é dedicada a ouvir seu histórico, analisar padrões de movimento e definir um plano de cuidado claro e compatível com a sua rotina.',
          },
          {
            question: 'Preciso de encaminhamento médico para iniciar?',
            answer:
              'Você pode agendar sua avaliação diretamente. Caso possua exames ou prescrição médica, recomenda-se trazê-los no primeiro atendimento.',
          },
          {
            question: 'Qual roupa é mais indicada para as sessões?',
            answer:
              'Roupas leves e confortáveis que permitam amplitude de movimento facilitam tanto a avaliação quanto os exercícios terapêuticos.',
          },
          {
            question: 'Qual a duração média de cada atendimento?',
            answer:
              'A duração varia conforme o plano terapêutico definido na avaliação inicial e será informada no momento do agendamento.',
          },
        ],
      },
      closingSection: {
        headline: 'Pronto para cuidar da sua mobilidade com a {{EMPRESA}}?',
        description:
          'Entre em contato para verificar disponibilidade de horários e agendar sua avaliação funcional.',
        ctaLabel: 'Solicitar atendimento',
      },
      footer: {
        tagline: 'Fisioterapia clínica, reabilitação e cuidado com o movimento.',
        illustrativeContact: {
          locationLabel: 'Endereço demonstrativo configurável no projeto final',
          scheduleLabel: 'Horários de atendimento definidos pela clínica',
          channelLabel: 'Canal de agendamento via WhatsApp ou formulário',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Direção editorial sofisticada em azul profundo e marfim, com tipografia serifada e ritmo visual cinematográfico.',
      highlights: ['Editorial azul profundo e marfim', 'Tipografia serifada de autoridade', 'Seções com profundidade e ritmo'],
      palette: {
        pageBg: '#FAF9F6',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#0B192C',
        textPrimary: '#0F172A',
        textSecondary: '#334155',
        textMuted: '#64748B',
        accentBg: '#1E3A5F',
        accentText: '#1E3A5F',
        accentBorder: '#CBD5E1',
        accentSoftBg: '#EFF4F9',
        borderSubtle: '#E2E0D8',
        heroBg: '#0A1628',
        heroText: '#F8FAFC',
        heroSubtext: '#CBD5E1',
        footerBg: '#070F1C',
        footerText: '#F1F5F9',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: FISIO_PHOTO,
        alt: 'Atendimento especializado em fisioterapia da {{EMPRESA}}',
        caption: 'Precisão Clínica & Cuidado',
        accentHex: '#60A5FA',
        secondaryHex: '#1E3A5F',
        surfaceHex: '#0A1628',
        tone: 'dark',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Centro de Reabilitação',
        headline: 'Precisão clínica e acolhimento em cada movimento recuperado.',
        subheadline:
          'A {{EMPRESA}} une avaliação minuciosa, terapia manual e reabilitação ativa em um ambiente projetado para tranquilidade e foco terapêutico.',
        primaryCta: 'Agendar avaliação',
        secondaryCta: 'Explorar abordagem',
        visual: {
          kind: 'photo',
          src: FISIO_PHOTO,
          alt: 'Ambiente clínico contemporâneo de reabilitação da {{EMPRESA}}',
          caption: 'Ciência do Movimento · {{EMPRESA}}',
          accentHex: '#93C5FD',
          secondaryHex: '#1E3A5F',
          surfaceHex: '#0B192C',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Nossa Abordagem',
        headline: 'Quando o cuidado técnico encontra um ritmo humano de atenção.',
        paragraphs: [
          'Na {{EMPRESA}}, cada processo de reabilitação é conduzido com calma, análise criteriosa e respeito à individualidade biológica de cada paciente.',
          'Mais do que tratar sintomas pontuais, buscamos compreender a história do corpo, restaurar a confiança nos movimentos e oferecer suporte contínuo.',
        ],
        illustrativeNote:
          'Texto ilustrativo de demonstração: esta apresentação será substituída pelos dados oficiais e diferenciais reais da {{EMPRESA}}.',
        visual: {
          kind: 'fisio-biomechanics',
          alt: 'Análise biomecânica e atendimento de fisioterapia',
          caption: 'Atenção Individualizada',
          accentHex: '#1E3A5F',
          secondaryHex: '#94A3B8',
          surfaceHex: '#F1F5F9',
          tone: 'light',
          variant: 3,
        },
      },
      servicesSection: {
        title: 'Áreas de atuação clínica',
        subtitle: 'Programas terapêuticos conduzidos com critério técnico na {{EMPRESA}}.',
        items: [
          {
            id: 'ortopedia',
            name: 'Fisioterapia Ortopédica Avançada',
            description:
              'Condutas direcionadas para coluna vertebral, articulações periféricas e reabilitação pós-cirúrgica.',
            highlight: 'Acompanhamento individual',
            ctaLabel: 'Solicitar avaliação',
          },
          {
            id: 'esportiva',
            name: 'Performance e Fisioterapia Esportiva',
            description:
              'Avaliação de assimetrias, prevenção de recidivas e retorno progressivo à prática esportiva.',
            highlight: 'Planejamento por fases',
            ctaLabel: 'Consultar agenda',
          },
          {
            id: 'manual',
            name: 'Terapia Manual Integrada',
            description:
              'Técnicas manuais suaves e específicas para ganho de mobilidade articular e alívio de sobrecargas.',
            highlight: 'Conforto e precisão',
            ctaLabel: 'Agendar horário',
          },
          {
            id: 'funcional',
            name: 'Reabilitação e Prevenção Postural',
            description:
              'Treinamento terapêutico voltado à estabilidade central, equilíbrio e ergonomia cotidiana.',
            highlight: 'Foco em autonomia',
            ctaLabel: 'Conhecer plano',
          },
        ],
      },
      differentialsSection: {
        title: 'Padrão de cuidado {{EMPRESA}}',
        subtitle: 'Cada detalhe do atendimento é planejado para gerar segurança ao paciente.',
        items: [
          {
            id: 'tempo',
            title: 'Tempo dedicado sem pressa',
            description: 'Atendimentos com duração planejada para ouvir, avaliar e executar cada etapa com calma.',
          },
          {
            id: 'criterio',
            title: 'Condutas baseadas em avaliação',
            description: 'Nenhuma etapa segue protocolos automáticos; tudo parte da resposta real do seu corpo.',
          },
          {
            id: 'estrutura',
            title: 'Espaço reservado e silencioso',
            description: 'Estrutura pensada para privacidade, conforto térmico e concentração durante os exercícios.',
          },
          {
            id: 'continuidade',
            title: 'Orientações entre sessões',
            description: 'Recomendações claras de rotina para potencializar a evolução fora do consultório.',
          },
        ],
      },
      gallerySection: {
        title: 'Atmosfera e espaços de cuidado',
        subtitle: 'Composição ilustrativa dos ambientes da {{EMPRESA}}.',
        items: [
          {
            id: 'p1',
            title: 'Recepção e estúdio integrado',
            subtitle: 'Chegada tranquila e acompanhamento individual',
            visual: {
              kind: 'photo',
              src: FISIO_PHOTO,
              alt: 'Estúdio clínico de fisioterapia da {{EMPRESA}}',
              accentHex: '#1E3A5F',
              secondaryHex: '#CBD5E1',
              surfaceHex: '#F1F5F9',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'p2',
            title: 'Consultório de avaliação',
            subtitle: 'Privacidade para diagnóstico funcional detalhado',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1600&q=85',
              alt: 'Consultório de avaliação fisioterapêutica',
              accentHex: '#60A5FA',
              secondaryHex: '#1E3A5F',
              surfaceHex: '#0F172A',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'p3',
            title: 'Estúdio de movimento',
            subtitle: 'Exercícios assistidos e progressão de força',
            visual: {
              kind: 'photo',
              src: FISIO_RECOVERY_PHOTO,
              alt: 'Exercícios de mobilidade e recuperação funcional na {{EMPRESA}}',
              accentHex: '#2563EB',
              secondaryHex: '#93C5FD',
              surfaceHex: '#EFF6FF',
              tone: 'light',
              objectPosition: 'left bottom',
            },
          },
          {
            id: 'p4',
            title: 'Sala de terapia manual',
            subtitle: 'Iluminação suave e conforto durante o atendimento',
            visual: {
              kind: 'fisio-studio',
              alt: 'Sala de terapia manual',
              accentHex: '#3B82F6',
              secondaryHex: '#1E293B',
              surfaceHex: '#0B192C',
              tone: 'dark',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Jornada de recuperação',
        subtitle: 'Etapas estruturadas para orientar sua evolução.',
        steps: [
          {
            stepNumber: '01',
            title: 'Escuta e agendamento',
            description: 'Primeiro contato para compreender suas queixas e organizar a data da avaliação.',
          },
          {
            stepNumber: '02',
            title: 'Diagnóstico funcional',
            description: 'Mapeamento de amplitude, força e sensibilidade para traçar objetivos realistas.',
          },
          {
            stepNumber: '03',
            title: 'Intervenção dirigida',
            description: 'Combinação de recursos manuais e movimento ativo em sessões progressivas.',
          },
          {
            stepNumber: '04',
            title: 'Alta orientada',
            description: 'Consolidação dos ganhos com plano preventivo de longo prazo.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas comuns',
        items: [
          {
            question: 'Quanto tempo leva para perceber evolução nas sessões?',
            answer:
              'Cada organismo responde em seu próprio tempo conforme a condição clínica e a regularidade dos cuidados. Na avaliação inicial, explicamos as etapas esperadas de forma transparente.',
          },
          {
            question: 'A {{EMPRESA}} atende casos pós-operatórios?',
            answer:
              'Sim, realizamos acompanhamento pós-operatório seguindo as liberações médicas e respeitando cada fase de cicatrização e ganho de carga.',
          },
          {
            question: 'É possível conciliar fisioterapia com academia ou esportes?',
            answer:
              'Sempre que seguro, adaptamos os estímulos e orientamos quais movimentos podem ser mantidos durante a reabilitação.',
          },
          {
            question: 'Como agendar uma avaliação?',
            answer:
              'Basta clicar no botão de contato para verificar os horários disponíveis e confirmar sua preferência.',
          },
        ],
      },
      closingSection: {
        headline: 'Inicie seu cuidado funcional com a {{EMPRESA}}.',
        description:
          'Solicite atendimento para agendar sua avaliação e conhecer a proposta terapêutica adequada ao seu momento.',
        ctaLabel: 'Agendar avaliação',
      },
      footer: {
        tagline: 'Fisioterapia de alto padrão · Movimento, prevenção e reabilitação.',
        illustrativeContact: {
          locationLabel: 'Localização inserida na publicação oficial do site',
          scheduleLabel: 'Atendimento mediante agendamento prévio',
          channelLabel: 'Atendimento direto via WhatsApp oficial da clínica',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Estética pura em branco, azul-gelo e tipografia leve, eliminando excessos para dar foco total ao cuidado.',
      highlights: ['Espaçamento amplo e sereno', 'Diretório limpo de serviços', 'Navegação direta sem ruído'],
      palette: {
        pageBg: '#FFFFFF',
        surfaceBg: '#F8FAFC',
        surfaceAltBg: '#F1F5F9',
        textPrimary: '#0F172A',
        textSecondary: '#475569',
        textMuted: '#64748B',
        accentBg: '#0284C7',
        accentText: '#0369A1',
        accentBorder: '#BAE6FD',
        accentSoftBg: '#F0F9FF',
        borderSubtle: '#E2E8F0',
        heroBg: '#FFFFFF',
        heroText: '#0F172A',
        heroSubtext: '#475569',
        footerBg: '#F8FAFC',
        footerText: '#0F172A',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: FISIO_PHOTO,
        alt: 'Visual minimalista de fisioterapia da {{EMPRESA}}',
        caption: 'Leveza & Movimento',
        accentHex: '#0284C7',
        secondaryHex: '#CBD5E1',
        surfaceHex: '#F8FAFC',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Fisioterapia clara, humana e focada no essencial.',
        subheadline:
          'Avaliação funcional, reabilitação e acompanhamento de movimento na {{EMPRESA}}, com comunicação objetiva desde o primeiro contato.',
        primaryCta: 'Marcar avaliação',
        visual: {
          kind: 'photo',
          src: FISIO_PHOTO,
          alt: 'Estúdio claro de fisioterapia e reabilitação da {{EMPRESA}}',
          caption: 'Espaço {{EMPRESA}}',
          accentHex: '#0284C7',
          secondaryHex: '#94A3B8',
          surfaceHex: '#F8FAFC',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Sobre a clínica',
        headline: 'Menos ruído, mais atenção ao que o seu corpo precisa.',
        paragraphs: [
          'A {{EMPRESA}} trabalha com atendimento direto e sem complicações, priorizando escuta qualificada e condutas práticas.',
          'Cada encontro é pensado para trazer clareza sobre o seu quadro e oferecer exercícios que façam sentido para a sua rotina.',
        ],
        illustrativeNote:
          'Nota demonstrativa: informações profissionais, registros e endereço real serão inseridos na etapa de publicação da {{EMPRESA}}.',
        visual: {
          kind: 'fisio-biomechanics',
          alt: 'Geometria limpa de alinhamento corporal',
          caption: 'Equilíbrio Postural',
          accentHex: '#0284C7',
          secondaryHex: '#E2E8F0',
          surfaceHex: '#FFFFFF',
          tone: 'light',
          variant: 4,
        },
      },
      servicesSection: {
        title: 'Serviços',
        subtitle: 'Áreas de atendimento disponíveis na {{EMPRESA}}.',
        items: [
          {
            id: 'm1',
            name: 'Fisioterapia Ortopédica',
            description: 'Cuidado para dores articulares, coluna e recuperação de lesões.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'm2',
            name: 'Reabilitação Funcional',
            description: 'Exercícios progressivos para restaurar força e amplitude.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'm3',
            name: 'Fisioterapia Esportiva',
            description: 'Prevenção e retorno seguro às atividades físicas.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'm4',
            name: 'Avaliação Funcional',
            description: 'Mapeamento inicial do movimento para direcionar o tratamento.',
            ctaLabel: 'Agendar',
          },
        ],
      },
      differentialsSection: {
        title: 'Princípios de atendimento',
        subtitle: 'Simplicidade e critério em toda a jornada.',
        items: [
          {
            id: 'd1',
            title: 'Escuta ativa',
            description: 'Compreensão real da rotina e das limitações antes de propor qualquer conduta.',
          },
          {
            id: 'd2',
            title: 'Horários organizados',
            description: 'Agendamento prático e atendimento sem esperas prolongadas.',
          },
          {
            id: 'd3',
            title: 'Orientações objetivas',
            description: 'Explicações diretas sobre postura, carga e prevenção no dia a dia.',
          },
          {
            id: 'd4',
            title: 'Espaço leve',
            description: 'Ambiente limpo, iluminado e tranquilo para favorecer a concentração.',
          },
        ],
      },
      gallerySection: {
        title: 'Galeria ilustrativa',
        subtitle: 'Recortes visuais do conceito espacial da {{EMPRESA}}.',
        items: [
          {
            id: 'mg1',
            title: 'Consultório integrado',
            subtitle: 'Luz natural e amplitude de espaço',
            visual: {
              kind: 'photo',
              src: FISIO_CLINIC_PHOTO,
              alt: 'Consultório iluminado de fisioterapia da {{EMPRESA}}',
              accentHex: '#0284C7',
              secondaryHex: '#CBD5E1',
              surfaceHex: '#F8FAFC',
              tone: 'light',
              objectPosition: 'right center',
            },
          },
          {
            id: 'mg2',
            title: 'Zona de mobilidade',
            subtitle: 'Superfícies limpas para exercícios guiados',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1600&q=85',
              alt: 'Zona de mobilidade minimalista',
              accentHex: '#0369A1',
              secondaryHex: '#BAE6FD',
              surfaceHex: '#F0F9FF',
              tone: 'light',
              variant: 2,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona',
        subtitle: 'Três passos simples para começar.',
        steps: [
          {
            stepNumber: '01',
            title: 'Escolha o horário',
            description: 'Envie uma mensagem para verificar disponibilidade.',
          },
          {
            stepNumber: '02',
            title: 'Faça sua avaliação',
            description: 'Entenda as causas do desconforto e o caminho de recuperação.',
          },
          {
            stepNumber: '03',
            title: 'Siga o plano',
            description: 'Sessões acompanhadas com foco em autonomia.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como agendar na {{EMPRESA}}?',
            answer: 'Clique em qualquer botão de contato para solicitar os horários livres da semana.',
          },
          {
            question: 'O atendimento é individual?',
            answer: 'Sim, o acompanhamento é focado nas necessidades específicas de cada pessoa.',
          },
          {
            question: 'Posso tirar dúvidas antes da primeira consulta?',
            answer: 'Sim, nossa equipe de recepção orienta sobre preparo e documentação necessária.',
          },
        ],
      },
      closingSection: {
        headline: 'Converse com a {{EMPRESA}}.',
        description: 'Solicite um horário para sua avaliação inicial.',
        ctaLabel: 'Solicitar contato',
      },
      footer: {
        tagline: '{{EMPRESA}} · Fisioterapia e Reabilitação.',
        illustrativeContact: {
          locationLabel: 'Endereço ilustrativo para demonstração',
          scheduleLabel: 'Atendimento com hora marcada',
          channelLabel: 'Contato direto configurável',
        },
      },
    },
  },
};

export default bundle;
