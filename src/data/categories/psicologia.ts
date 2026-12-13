import { CategoryBundle } from '../../types/simulator';

import PSICO_PHOTO_ASSET from '../../assets/images/psico_therapy_sanctuary_1797196175175.jpg.asset.json';
const PSICO_PHOTO = PSICO_PHOTO_ASSET.url;

const bundle: CategoryBundle = {
  id: 'psicologia',
  name: 'Psicologia',
  segmentTag: 'Saúde Emocional e Acolhimento',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Paleta orgânica em verde-sálvia e areia suave, com arquitetura acolhedora e informações claras sobre terapia.',
      highlights: ['Estética acolhedora em verde e bege', 'Modalidades online e presencial', 'Estrutura calma e legível'],
      palette: {
        pageBg: '#F9F7F4',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EFF3EF',
        textPrimary: '#1F2924',
        textSecondary: '#3E4C44',
        textMuted: '#68756D',
        accentBg: '#3D6150',
        accentText: '#355747',
        accentBorder: '#C7D6CD',
        accentSoftBg: '#E6EFE9',
        borderSubtle: '#E5E0D8',
        heroBg: '#F3EFE9',
        heroText: '#1F2924',
        heroSubtext: '#4A574F',
        footerBg: '#1F2924',
        footerText: '#F5F2EC',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: PSICO_PHOTO,
        alt: 'Consultório acolhedor de psicologia da {{EMPRESA}}',
        caption: 'Escuta & Acolhimento',
        accentHex: '#3D6150',
        secondaryHex: '#C2A887',
        surfaceHex: '#F3EFE9',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Atendimento Psicológico',
        headline: 'Um espaço seguro para escuta, reflexão e cuidado emocional.',
        subheadline:
          'Na {{EMPRESA}}, o atendimento psicológico oferece acolhimento ético e confidencial para lidar com transições, ansiedade, relacionamentos e autoconhecimento.',
        primaryCta: 'Agendar conversa inicial',
        secondaryCta: 'Conhecer modalidades',
        visual: {
          kind: 'photo',
          src: PSICO_PHOTO,
          alt: 'Sala serena de psicoterapia com poltronas confortáveis e luz natural na {{EMPRESA}}',
          caption: 'Saúde Emocional · {{EMPRESA}}',
          accentHex: '#3D6150',
          secondaryHex: '#B69B7D',
          surfaceHex: '#EFECE6',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Acolhimento',
        headline: 'Cuidar da saúde emocional no seu próprio tempo.',
        paragraphs: [
          'Procurar psicoterapia é um passo importante de cuidado consigo mesmo. A {{EMPRESA}} preza por uma escuta atenta, livre de julgamentos e fundamentada na ética profissional.',
          'As sessões acontecem em um ambiente pensado para tranquilidade e sigilo, respeitando a singularidade da história de cada pessoa.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: registro profissional, abordagem teórica e dados reais serão inseridos conforme o perfil da {{EMPRESA}}.',
        visual: {
          kind: 'psico-balance',
          alt: 'Equilíbrio emocional e escuta clínica',
          caption: 'Espaço de Escuta e Sigilo',
          accentHex: '#4A6E5C',
          secondaryHex: '#D1C0A8',
          surfaceHex: '#F6F3ED',
          tone: 'light',
          variant: 2,
        },
      },
      servicesSection: {
        title: 'Modalidades de atendimento',
        subtitle: 'Opções estruturadas para diferentes necessidades na {{EMPRESA}}.',
        items: [
          {
            id: 'individual',
            name: 'Terapia Individual',
            description:
              'Acompanhamento contínuo focado em autoconhecimento, manejo de emoções, luto, estresse e decisões de vida.',
            highlight: 'Sessões semanais',
            ctaLabel: 'Solicitar horário',
          },
          {
            id: 'online',
            name: 'Atendimento Psicológico Online',
            description:
              'Encontros por videochamada em plataforma reservada, mantendo privacidade e continuidade terapêutica à distância.',
            highlight: 'Flexibilidade de local',
            ctaLabel: 'Consultar agenda',
          },
          {
            id: 'presencial',
            name: 'Atendimento Presencial',
            description:
              'Sessões em consultório acolhedor, com conforto acústico e iluminação pensada para o bem-estar.',
            highlight: 'Ambiente reservado',
            ctaLabel: 'Agendar sessão',
          },
          {
            id: 'acolhimento',
            name: 'Orientação e Acolhimento Pontual',
            description:
              'Primeira escuta para compreender sua demanda e avaliar a melhor forma de condução do processo terapêutico.',
            highlight: 'Primeiro contato',
            ctaLabel: 'Conversar sobre horários',
          },
        ],
      },
      differentialsSection: {
        title: 'Compromisso com o seu processo',
        subtitle: 'Diretrizes que guiam o acompanhamento na {{EMPRESA}}.',
        items: [
          {
            id: 'sigilo',
            title: 'Sigilo e ética profissional',
            description: 'Ambiente pautado pela confidencialidade e respeito integral à privacidade de quem busca apoio.',
          },
          {
            id: 'ritmo',
            title: 'Respeito ao tempo individual',
            description: 'Sem pressões ou fórmulas prontas: o percurso terapêutico acompanha suas possibilidades.',
          },
          {
            id: 'clareza',
            title: 'Comunicação clara desde o início',
            description: 'Explicação transparente sobre funcionamento, duração das sessões e combinados de atendimento.',
          },
          {
            id: 'conforto',
            title: 'Modalidades adaptáveis',
            description: 'Possibilidade de atendimento presencial ou online conforme sua rotina e preferência.',
          },
        ],
      },
      gallerySection: {
        title: 'Atmosfera do consultório',
        subtitle: 'Representações visuais de serenidade e bem-estar da {{EMPRESA}}.',
        items: [
          {
            id: 'ps1',
            title: 'Espaço de acolhimento',
            subtitle: 'Tons naturais e silêncio para conversas tranquilas',
            visual: {
              kind: 'photo',
              src: PSICO_PHOTO,
              alt: 'Consultório de psicologia com poltronas em linho e plantas naturais',
              accentHex: '#3D6150',
              secondaryHex: '#C5B097',
              surfaceHex: '#F3EFE8',
              tone: 'light',
              objectPosition: 'left center',
            },
          },
          {
            id: 'ps2',
            title: 'Horizonte emocional',
            subtitle: 'Construção gradual de clareza interna',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85',
              alt: 'Composição de serenidade emocional',
              accentHex: '#52796F',
              secondaryHex: '#D8C7B4',
              surfaceHex: '#F7F4EF',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'ps3',
            title: 'Equilíbrio cotidiano',
            subtitle: 'Pausas para reorganizar pensamentos e limites',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1600&q=85',
              alt: 'Composição visual de equilíbrio',
              accentHex: '#6B7F6E',
              secondaryHex: '#B89F83',
              surfaceHex: '#EFECE5',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'ps4',
            title: 'Atendimento online reservado',
            subtitle: 'Acolhimento com privacidade onde você estiver',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85',
              alt: 'Representação de atendimento online acolhedor',
              accentHex: '#355747',
              secondaryHex: '#C9B79C',
              surfaceHex: '#EFF3EF',
              tone: 'light',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Como começar seu acompanhamento',
        subtitle: 'Um caminho simples para dar o primeiro passo.',
        steps: [
          {
            stepNumber: '01',
            title: 'Solicite um horário',
            description: 'Entre em contato informando se prefere atendimento presencial ou online.',
          },
          {
            stepNumber: '02',
            title: 'Primeira sessão',
            description: 'Encontro inicial para conversar sobre o que motivou a busca pela terapia e alinhar expectativas.',
          },
          {
            stepNumber: '03',
            title: 'Continuidade terapêutica',
            description: 'Encontros regulares em horário combinado para aprofundar o cuidado emocional.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como funciona a primeira consulta na {{EMPRESA}}?',
            answer:
              'É um momento de escuta inicial para que você possa expor o que está vivendo, tirar dúvidas sobre o processo e avaliar se deseja seguir com o acompanhamento.',
          },
          {
            question: 'O atendimento online tem a mesma seriedade do presencial?',
            answer:
              'Sim. O encontro online segue os mesmos princípios éticos e de sigilo, bastando estar em um ambiente reservado com conexão estável.',
          },
          {
            question: 'Qual a frequência recomendada das sessões?',
            answer:
              'Em geral, inicia-se com encontros semanais para construir continuidade, podendo ser ajustado conforme a necessidade clínica.',
          },
          {
            question: 'As informações compartilhadas são confidenciais?',
            answer:
              'Sim, o sigilo profissional é um pilar fundamental da prática psicológica.',
          },
        ],
      },
      closingSection: {
        headline: 'Quando fizer sentido para você, a {{EMPRESA}} está pronta para acolher.',
        description: 'Envie uma mensagem para consultar disponibilidade de horários.',
        ctaLabel: 'Agendar primeira conversa',
      },
      footer: {
        tagline: 'Psicologia clínica · Escuta, sigilo e cuidado com a saúde emocional.',
        illustrativeContact: {
          locationLabel: 'Consultório presencial e modalidade online (dados ilustrativos)',
          scheduleLabel: 'Sessões com horário previamente agendado',
          channelLabel: 'Agendamento direto sem burocracia',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Composição editorial terrosa e musgo profundo com tipografia literária, pensada para transmitir serenidade madura.',
      highlights: ['Contrastes terrosos sofisticados', 'Ritmo editorial contemplativo', 'Tipografia serifada humanizada'],
      palette: {
        pageBg: '#F6F2EB',
        surfaceBg: '#FCFBF8',
        surfaceAltBg: '#23332B',
        textPrimary: '#1E2420',
        textSecondary: '#434C46',
        textMuted: '#6D746E',
        accentBg: '#2A4035',
        accentText: '#2A4035',
        accentBorder: '#D5CBBF',
        accentSoftBg: '#EAE4D9',
        borderSubtle: '#E2DBD0',
        heroBg: '#1E2B24',
        heroText: '#F7F4EE',
        heroSubtext: '#CFD6D1',
        footerBg: '#16201B',
        footerText: '#ECE7DE',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: PSICO_PHOTO,
        alt: 'Ambiente sereno de psicologia para {{EMPRESA}}',
        caption: 'Presença & Serenidade',
        accentHex: '#B69B74',
        secondaryHex: '#3F5E4D',
        surfaceHex: '#1E2B24',
        tone: 'dark',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Clínica de Psicologia',
        headline: 'Escuta profunda para atravessar mudanças com mais clareza.',
        subheadline:
          'A {{EMPRESA}} oferece um espaço terapêutico acolhedor, sereno e confidencial para quem busca equilíbrio emocional e compreensão de si.',
        primaryCta: 'Agendar consulta',
        secondaryCta: 'Conhecer o espaço',
        visual: {
          kind: 'photo',
          src: PSICO_PHOTO,
          alt: 'Consultório acolhedor em tons sálvia e madeira natural da {{EMPRESA}}',
          caption: 'Acolhimento Terapêutico · {{EMPRESA}}',
          accentHex: '#C5AA84',
          secondaryHex: '#436654',
          surfaceHex: '#1E2B24',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Propósito Clínico',
        headline: 'Um intervalo de pausa e presença em meio à rotina acelerada.',
        paragraphs: [
          'Acreditamos que o cuidado emocional exige tempo, delicadeza e rigor ético. Na {{EMPRESA}}, cada atendimento é construído como um diálogo vivo entre história, afeto e escolha.',
          'Oferecemos atendimento presencial e online com a mesma atenção à privacidade e ao conforto emocional.',
        ],
        illustrativeNote:
          'Texto demonstrativo: biografia clínica, formação acadêmica e registro profissional serão incluídos na versão final da {{EMPRESA}}.',
        visual: {
          kind: 'psico-sanctuary',
          alt: 'Ambiente terapêutico da {{EMPRESA}}',
          caption: 'Consultório Acolhedor',
          accentHex: '#2A4035',
          secondaryHex: '#C2A882',
          surfaceHex: '#EFE9DF',
          tone: 'light',
          variant: 3,
        },
      },
      servicesSection: {
        title: 'Formas de atendimento',
        subtitle: 'Caminhos terapêuticos adaptados ao momento de cada pessoa.',
        items: [
          {
            id: 'p1',
            name: 'Psicoterapia Individual',
            description:
              'Acompanhamento clínico regular para elaborar conflitos, ansiedades, lutos e escolhas pessoais.',
            highlight: 'Presencial ou online',
            ctaLabel: 'Solicitar horário',
          },
          {
            id: 'p2',
            name: 'Terapia Online Internacional e Nacional',
            description:
              'Sessões estruturadas em ambiente virtual seguro, mantendo vínculo e continuidade mesmo em viagens ou mudanças.',
            highlight: 'Fuso flexível',
            ctaLabel: 'Consultar horários',
          },
          {
            id: 'p3',
            name: 'Acolhimento em Transições de Vida',
            description:
              'Suporte psicológico em mudanças profissionais, familiares ou momentos de sobrecarga emocional.',
            highlight: 'Escuta dedicada',
            ctaLabel: 'Agendar conversa',
          },
          {
            id: 'p4',
            name: 'Sessões Presenciais',
            description:
              'Atendimento em espaço silencioso, reservado e com estética orgânica acolhedora.',
            highlight: 'Privacidade total',
            ctaLabel: 'Conhecer disponibilidade',
          },
        ],
      },
      differentialsSection: {
        title: 'Pilares da {{EMPRESA}}',
        subtitle: 'O que sustenta uma relação terapêutica de confiança.',
        items: [
          {
            id: 'dp1',
            title: 'Escuta sem julgamentos',
            description: 'Espaço aberto para falar sobre dúvidas, fragilidades e afetos com segurança.',
          },
          {
            id: 'dp2',
            title: 'Estética que acalma',
            description: 'Cuidado visual e sensorial em todos os pontos de contato, do site ao consultório.',
          },
          {
            id: 'dp3',
            title: 'Continuidade consistente',
            description: 'Compromisso com pontualidade, constância e acompanhamento ético.',
          },
          {
            id: 'dp4',
            title: 'Privacidade preservada',
            description: 'Atendimento sigiloso tanto no formato presencial quanto por videochamada.',
          },
        ],
      },
      gallerySection: {
        title: 'Essência visual do atendimento',
        subtitle: 'Composição ilustrativa dos ambientes e atmosfera da {{EMPRESA}}.',
        items: [
          {
            id: 'gp1',
            title: 'Sala de escuta',
            subtitle: 'Texturas naturais e conforto silencioso',
            visual: {
              kind: 'photo',
              src: PSICO_PHOTO,
              alt: 'Sala reservada de psicoterapia na {{EMPRESA}}',
              accentHex: '#2A4035',
              secondaryHex: '#B99F79',
              surfaceHex: '#EFE9DF',
              tone: 'light',
              objectPosition: 'right center',
            },
          },
          {
            id: 'gp2',
            title: 'Luz e contemplação',
            subtitle: 'Calma para organizar ideias e sentimentos',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1600&q=85',
              alt: 'Composição contemplativa em verde musgo',
              accentHex: '#C5AA84',
              secondaryHex: '#2A4035',
              surfaceHex: '#1E2B24',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'gp3',
            title: 'Diálogo terapêutico',
            subtitle: 'Presença e atenção genuína em cada encontro',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85',
              alt: 'Composição de equilíbrio e calma',
              accentHex: '#527060',
              secondaryHex: '#D6C8B6',
              surfaceHex: '#F6F2EB',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'gp4',
            title: 'Espaço de pausa',
            subtitle: 'Desaceleração consciente para o cuidado mental',
            visual: {
              kind: 'psico-sanctuary',
              alt: 'Atmosfera noturna acolhedora',
              accentHex: '#B69B74',
              secondaryHex: '#354E41',
              surfaceHex: '#18221D',
              tone: 'dark',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Percurso inicial',
        subtitle: 'Três etapas claras até a sua primeira sessão.',
        steps: [
          {
            stepNumber: '01',
            title: 'Primeiro contato',
            description: 'Envie uma mensagem informando sua preferência de horário e modalidade.',
          },
          {
            stepNumber: '02',
            title: 'Alinhamento',
            description: 'Receba as orientações práticas e confirme o dia do encontro inicial.',
          },
          {
            stepNumber: '03',
            title: 'Início do processo',
            description: 'Realize sua primeira sessão com escuta dedicada na {{EMPRESA}}.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Não sei exatamente por onde começar a falar. Tudo bem?',
            answer:
              'Sim. O início do processo serve justamente para acolher o que você consegue expressar no momento, sem exigência de roteiro prévio.',
          },
          {
            question: 'Posso alternar entre sessões presenciais e online?',
            answer:
              'A flexibilidade de modalidade pode ser combinada previamente conforme a disponibilidade da agenda.',
          },
          {
            question: 'Quanto tempo dura cada encontro?',
            answer:
              'Os detalhes de duração e combinados de atendimento são apresentados logo no primeiro contato.',
          },
        ],
      },
      closingSection: {
        headline: 'Dê espaço para o seu bem-estar emocional com a {{EMPRESA}}.',
        description: 'Consulte a agenda disponível e dê o primeiro passo no seu ritmo.',
        ctaLabel: 'Solicitar horário',
      },
      footer: {
        tagline: '{{EMPRESA}} · Atendimento Psicológico e Saúde Emocional.',
        illustrativeContact: {
          locationLabel: 'Endereço configurável na publicação do projeto',
          scheduleLabel: 'Consultas com agendamento individual',
          channelLabel: 'Contato direto e reservado',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Bege-linho muito claro, linhas finas e espaço silencioso para transmitir acolhimento sem excesso visual.',
      highlights: ['Leitura leve e sem sobrecarga', 'Visual em linho e grafite suave', 'Acesso rápido ao agendamento'],
      palette: {
        pageBg: '#FBF9F5',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#F3EFE7',
        textPrimary: '#242320',
        textSecondary: '#4E4B45',
        textMuted: '#78736A',
        accentBg: '#5C6F5E',
        accentText: '#495A4B',
        accentBorder: '#D6D1C6',
        accentSoftBg: '#EEF1ED',
        borderSubtle: '#E7E2D8',
        heroBg: '#FBF9F5',
        heroText: '#242320',
        heroSubtext: '#57534C',
        footerBg: '#F3EFE7',
        footerText: '#242320',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: PSICO_PHOTO,
        alt: 'Visual acolhedor de psicologia da {{EMPRESA}}',
        caption: 'Calma & Clareza',
        accentHex: '#5C6F5E',
        secondaryHex: '#C9BEA9',
        surfaceHex: '#F3EFE7',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Atendimento psicológico com leveza, sigilo e escuta.',
        subheadline:
          'Terapia individual presencial e online na {{EMPRESA}}, pensada para oferecer clareza emocional no seu dia a dia.',
        primaryCta: 'Agendar sessão',
        visual: {
          kind: 'photo',
          src: PSICO_PHOTO,
          alt: 'Consultório iluminado e acolhedor da {{EMPRESA}}',
          caption: 'Saúde Emocional',
          accentHex: '#5C6F5E',
          secondaryHex: '#D4C8B4',
          surfaceHex: '#F3EFE7',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Apresentação',
        headline: 'Um ambiente simples e reservado para conversar sobre o que importa.',
        paragraphs: [
          'A {{EMPRESA}} prioriza um contato acolhedor desde a primeira leitura do site: texto direto, ritmo calmo e transparência sobre como funciona a terapia.',
          'Seja em momentos de angústia ou de busca por autoconhecimento, cada sessão é um espaço seu.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: dados de registro profissional e horários reais serão preenchidos na personalização final da {{EMPRESA}}.',
        visual: {
          kind: 'psico-horizon',
          alt: 'Horizonte sereno minimalista',
          caption: 'Escuta Individual',
          accentHex: '#5C6F5E',
          secondaryHex: '#E0D7C6',
          surfaceHex: '#FAF7F0',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Atendimentos',
        subtitle: 'Modalidades oferecidas pela {{EMPRESA}}.',
        items: [
          {
            id: 'pm1',
            name: 'Terapia Individual',
            description: 'Acompanhamento psicológico contínuo para jovens e adultos.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'pm2',
            name: 'Atendimento Online',
            description: 'Sessões por vídeo com privacidade e praticidade.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'pm3',
            name: 'Atendimento Presencial',
            description: 'Encontros em consultório reservado e tranquilo.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'pm4',
            name: 'Saúde Emocional e Rotina',
            description: 'Apoio para lidar com estresse, limites e mudanças.',
            ctaLabel: 'Agendar',
          },
        ],
      },
      differentialsSection: {
        title: 'O que valorizamos',
        subtitle: 'Simplicidade e ética no cuidado.',
        items: [
          {
            id: 'dpm1',
            title: 'Privacidade',
            description: 'Sigilo em todas as etapas do atendimento.',
          },
          {
            id: 'dpm2',
            title: 'Acolhimento humano',
            description: 'Relação terapêutica respeitosa e próxima.',
          },
          {
            id: 'dpm3',
            title: 'Agenda organizada',
            description: 'Combinados claros de horários e cancelamentos.',
          },
          {
            id: 'dpm4',
            title: 'Sem ruído visual',
            description: 'Comunicação serena e fácil de compreender.',
          },
        ],
      },
      gallerySection: {
        title: 'Espaço e atmosfera',
        subtitle: 'Ilustração visual do ambiente da {{EMPRESA}}.',
        items: [
          {
            id: 'gpm1',
            title: 'Consultório sereno',
            subtitle: 'Paleta natural e iluminação suave',
            visual: {
              kind: 'photo',
              src: PSICO_PHOTO,
              alt: 'Consultório de psicologia da {{EMPRESA}} em tons naturais',
              accentHex: '#5C6F5E',
              secondaryHex: '#D2C6B2',
              surfaceHex: '#F3EFE7',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'gpm2',
            title: 'Atenção plena',
            subtitle: 'Pausa semanal para cuidar de si',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1600&q=85',
              alt: 'Representação de equilíbrio emocional',
              accentHex: '#495A4B',
              secondaryHex: '#C5B8A0',
              surfaceHex: '#FAF7F0',
              tone: 'light',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona',
        subtitle: 'Três passos para iniciar.',
        steps: [
          {
            stepNumber: '01',
            title: 'Contato',
            description: 'Envie sua preferência de horário e modalidade.',
          },
          {
            stepNumber: '02',
            title: 'Primeiro encontro',
            description: 'Conversa inicial acolhedora para alinhar o processo.',
          },
          {
            stepNumber: '03',
            title: 'Acompanhamento',
            description: 'Sessões regulares no ritmo combinado.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas frequentes',
        items: [
          {
            question: 'Como agendar uma sessão na {{EMPRESA}}?',
            answer: 'Clique no botão de agendamento para verificar os horários disponíveis.',
          },
          {
            question: 'Há atendimento online?',
            answer: 'Sim, atendemos de forma online e presencial conforme sua preferência.',
          },
          {
            question: 'Qual a política de sigilo?',
            answer: 'Todo o atendimento segue o código de ética profissional e garante confidencialidade.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende seu horário com a {{EMPRESA}}.',
        description: 'Estamos à disposição para esclarecer dúvidas iniciais.',
        ctaLabel: 'Entrar em contato',
      },
      footer: {
        tagline: '{{EMPRESA}} · Psicologia e Saúde Emocional.',
        illustrativeContact: {
          locationLabel: 'Atendimento presencial e online (ilustrativo)',
          scheduleLabel: 'Horários mediante agendamento',
          channelLabel: 'Canal direto para agendamentos',
        },
      },
    },
  },
};

export default bundle;
