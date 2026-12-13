import { CategoryBundle } from '../../types/simulator';

import FONO_PHOTO_ASSET from '../../assets/images/fono_speech_clinic_1797196176828.jpg.asset.json';
const FONO_PHOTO = FONO_PHOTO_ASSET.url;

const bundle: CategoryBundle = {
  id: 'fonoaudiologia',
  name: 'Fonoaudiologia',
  segmentTag: 'Comunicação, Voz e Linguagem',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Azul claro, branco e verde suave com estrutura acolhedora e clara para famílias e adultos.',
      highlights: ['Linguagem acessível para pais e adultos', 'Foco em fala, voz e audição', 'Visual claro e organizado'],
      palette: {
        pageBg: '#F7FAFB',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EAF4F4',
        textPrimary: '#0F252E',
        textSecondary: '#354F59',
        textMuted: '#637C85',
        accentBg: '#0E7490',
        accentText: '#0E7490',
        accentBorder: '#BAE6FD',
        accentSoftBg: '#E0F2FE',
        borderSubtle: '#DDE9ED',
        heroBg: '#EEF7F8',
        heroText: '#0F252E',
        heroSubtext: '#3D5761',
        footerBg: '#0F252E',
        footerText: '#F0F7F9',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: FONO_PHOTO,
        alt: 'Atendimento acolhedor de fonoaudiologia da {{EMPRESA}}',
        caption: 'Comunicação & Voz',
        accentHex: '#0E7490',
        secondaryHex: '#5EEAD4',
        surfaceHex: '#EEF7F8',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Fonoaudiologia Clínica',
        headline: 'Desenvolvimento da comunicação, fala e voz com acolhimento.',
        subheadline:
          'A {{EMPRESA}} realiza avaliação e acompanhamento fonoaudiológico para crianças e adultos, promovendo autonomia ao falar, ouvir e se expressar.',
        primaryCta: 'Agendar avaliação',
        secondaryCta: 'Conhecer atendimentos',
        visual: {
          kind: 'photo',
          src: FONO_PHOTO,
          alt: 'Consultório acolhedor de fonoaudiologia com atendimento lúdico na {{EMPRESA}}',
          caption: 'Linguagem, Fala e Audição · {{EMPRESA}}',
          accentHex: '#0E7490',
          secondaryHex: '#2DD4BF',
          surfaceHex: '#E0F2FE',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Sobre o atendimento',
        headline: 'Comunicar-se bem transforma relações, aprendizagem e confiança.',
        paragraphs: [
          'Na {{EMPRESA}}, cada atendimento começa por uma escuta cuidadosa da rotina do paciente ou da família, compreendendo desafios específicos da fala, linguagem, voz ou audição.',
          'As sessões combinam técnicas terapêuticas claras com orientações práticas para que os avanços também aconteçam em casa, na escola ou no trabalho.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: especializações, CRFa e localização oficial serão configurados para a {{EMPRESA}} na entrega do site.',
        visual: {
          kind: 'fono-dialogue',
          alt: 'Diálogo terapêutico infantil e adulto',
          caption: 'Atendimento Infantil e Adulto',
          accentHex: '#0891B2',
          secondaryHex: '#86EFAC',
          surfaceHex: '#F0FDFA',
          tone: 'light',
          variant: 2,
        },
      },
      servicesSection: {
        title: 'Áreas de atuação fonoaudiológica',
        subtitle: 'Cuidados especializados adaptados a cada faixa etária na {{EMPRESA}}.',
        items: [
          {
            id: 'fala-linguagem',
            name: 'Fala e Desenvolvimento da Linguagem',
            description:
              'Acompanhamento de trocas na fala, aquisição de vocabulário, fluência e comunicação infantil.',
            highlight: 'Público infantil e escolar',
            ctaLabel: 'Agendar avaliação',
          },
          {
            id: 'voz',
            name: 'Saúde e Aperfeiçoamento da Voz',
            description:
              'Cuidado vocal para profissionais da voz, fadiga vocal, rouquidão recorrente e projeção.',
            highlight: 'Atendimento adulto',
            ctaLabel: 'Consultar horários',
          },
          {
            id: 'audicao',
            name: 'Audição e Processamento Auditivo',
            description:
              'Avaliação e estimulação de habilidades auditivas essenciais para compreensão da fala e aprendizagem.',
            highlight: 'Escuta e atenção',
            ctaLabel: 'Solicitar informações',
          },
          {
            id: 'motricidade',
            name: 'Motricidade Orofacial',
            description:
              'Trabalho direcionado às funções de respiração, mastigação, deglutição e musculatura da fala.',
            highlight: 'Cuidado funcional',
            ctaLabel: 'Agendar consulta',
          },
        ],
      },
      differentialsSection: {
        title: 'Como a {{EMPRESA}} cuida de cada etapa',
        subtitle: 'Acolhimento técnico com linguagem clara para pacientes e familiares.',
        items: [
          {
            id: 'fd1',
            title: 'Orientação às famílias',
            description: 'Conversas regulares com pais e responsáveis para integrar estímulos na rotina.',
          },
          {
            id: 'fd2',
            title: 'Recursos lúdicos e funcionais',
            description: 'Atividades adaptadas à idade, mantendo o engajamento durante toda a sessão.',
          },
          {
            id: 'fd3',
            title: 'Integração interdisciplinar',
            description: 'Diálogo respeitoso com escolas e outros profissionais quando necessário.',
          },
          {
            id: 'fd4',
            title: 'Ambiente acolhedor',
            description: 'Consultório iluminado, silencioso e preparado para conforto acústico.',
          },
        ],
      },
      gallerySection: {
        title: 'Estrutura e atividades',
        subtitle: 'Representação visual dos espaços de atendimento da {{EMPRESA}}.',
        items: [
          {
            id: 'fg1',
            title: 'Sala de terapia infantil',
            subtitle: 'Estímulos visuais organizados para linguagem e fala',
            visual: {
              kind: 'photo',
              src: FONO_PHOTO,
              alt: 'Sala infantil acolhedora de fonoaudiologia na {{EMPRESA}}',
              accentHex: '#0E7490',
              secondaryHex: '#6EE7B7',
              surfaceHex: '#ECFDF5',
              tone: 'light',
              objectPosition: 'left center',
            },
          },
          {
            id: 'fg2',
            title: 'Treinamento e cuidado vocal',
            subtitle: 'Exercícios de respiração e projeção saudável',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85',
              alt: 'Representação de terapia vocal',
              accentHex: '#0284C7',
              secondaryHex: '#A7F3D0',
              surfaceHex: '#F0F9FF',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'fg3',
            title: 'Avaliação auditiva e atenção',
            subtitle: 'Ambiente silencioso para testes e estimulação',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85',
              alt: 'Ambiente de estimulação auditiva',
              accentHex: '#0F766E',
              secondaryHex: '#7DD3FC',
              surfaceHex: '#F0FDFA',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'fg4',
            title: 'Acolhimento familiar',
            subtitle: 'Devolutivas claras e planejamento conjunto',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=85',
              alt: 'Espaço de acolhimento familiar',
              accentHex: '#0369A1',
              secondaryHex: '#99F6E4',
              surfaceHex: '#EEF7F8',
              tone: 'light',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona o acompanhamento',
        subtitle: 'Passo a passo simples na {{EMPRESA}}.',
        steps: [
          {
            stepNumber: '01',
            title: 'Contato inicial',
            description: 'Identificamos se o atendimento é infantil ou adulto e organizamos o primeiro horário.',
          },
          {
            stepNumber: '02',
            title: 'Avaliação fonoaudiológica',
            description: 'Observação clínica, testes específicos e escuta do histórico de comunicação.',
          },
          {
            stepNumber: '03',
            title: 'Devolutiva e plano',
            description: 'Apresentação clara dos achados e definição de metas terapêuticas.',
          },
          {
            stepNumber: '04',
            title: 'Sessões e orientações',
            description: 'Acompanhamento regular com exercícios práticos para o dia a dia.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Quando procurar avaliação fonoaudiológica para crianças?',
            answer:
              'Sempre que houver dúvidas sobre atraso na fala, dificuldade na compreensão, trocas persistentes de sons ou queixas escolares de leitura e escrita.',
          },
          {
            question: 'A {{EMPRESA}} também atende adultos?',
            answer:
              'Sim, realizamos atendimento para adultos em questões de voz profissional, dicção, fluência, motricidade orofacial e reabilitação.',
          },
          {
            question: 'Os pais participam das sessões infantis?',
            answer:
              'O formato de participação é combinado conforme a idade da criança e os objetivos terapêuticos, sempre com devolutivas frequentes.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende sua avaliação fonoaudiológica na {{EMPRESA}}.',
        description: 'Converse conosco para consultar horários para atendimento infantil ou adulto.',
        ctaLabel: 'Solicitar horário',
      },
      footer: {
        tagline: '{{EMPRESA}} · Fonoaudiologia, Linguagem, Voz e Audição.',
        illustrativeContact: {
          locationLabel: 'Consultório configurado para dados reais na publicação',
          scheduleLabel: 'Atendimento com hora marcada',
          channelLabel: 'Agendamento direto via WhatsApp',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Composição refinada em azul-petróleo suave, branco-pérola e verde-menta discreto, transmitindo confiança clínica.',
      highlights: ['Estética clínica refinada', 'Destaque para voz e linguagem', 'Navegação acolhedora e estruturada'],
      palette: {
        pageBg: '#F9FBFB',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#0E313B',
        textPrimary: '#0E242B',
        textSecondary: '#355059',
        textMuted: '#657D85',
        accentBg: '#145365',
        accentText: '#145365',
        accentBorder: '#B9DDE2',
        accentSoftBg: '#E6F4F6',
        borderSubtle: '#DDE8EA',
        heroBg: '#0E313B',
        heroText: '#F7FBFC',
        heroSubtext: '#C6DCE1',
        footerBg: '#092128',
        footerText: '#E6F1F3',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: FONO_PHOTO,
        alt: 'Visual de clínica de fonoaudiologia da {{EMPRESA}}',
        caption: 'Voz, Fala & Clareza',
        accentHex: '#5EEAD4',
        secondaryHex: '#145365',
        surfaceHex: '#0E313B',
        tone: 'dark',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Centro de Fonoaudiologia',
        headline: 'Cuidado especializado para cada palavra, som e expressão.',
        subheadline:
          'Atendimento fonoaudiológico infantil e adulto na {{EMPRESA}}, unindo técnica atualizada, ambiente tranquilo e diálogo próximo com cada paciente.',
        primaryCta: 'Agendar avaliação',
        secondaryCta: 'Explorar especialidades',
        visual: {
          kind: 'photo',
          src: FONO_PHOTO,
          alt: 'Atendimento fonoaudiológico especializado em sala acústica da {{EMPRESA}}',
          caption: 'Comunicação & Audição · {{EMPRESA}}',
          accentHex: '#5EEAD4',
          secondaryHex: '#145365',
          surfaceHex: '#0E313B',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Propósito',
        headline: 'Quando a técnica clínica encontra o acolhimento humano.',
        paragraphs: [
          'A {{EMPRESA}} atua no cuidado integral da comunicação humana, respeitando o ritmo de desenvolvimento de crianças e as demandas profissionais e clínicas de adultos.',
          'Trabalhamos com objetivos mensuráveis, orientações claras e atenção ao bem-estar emocional de quem busca apoio.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: credenciais clínicas e endereço real serão inseridos na configuração final da {{EMPRESA}}.',
        visual: {
          kind: 'fono-dialogue',
          alt: 'Atendimento clínico acolhedor',
          caption: 'Acolhimento Infantil e Adulto',
          accentHex: '#145365',
          secondaryHex: '#6EE7B7',
          surfaceHex: '#ECF7F8',
          tone: 'light',
          variant: 3,
        },
      },
      servicesSection: {
        title: 'Especialidades clínicas',
        subtitle: 'Programas de avaliação e terapia na {{EMPRESA}}.',
        items: [
          {
            id: 'fop1',
            name: 'Linguagem Infantil e Alfabetização',
            description:
              'Avaliação e estimulação de fala, compreensão, vocabulário e habilidades pré-escolares.',
            highlight: 'Atendimento lúdico',
            ctaLabel: 'Agendar avaliação',
          },
          {
            id: 'fop2',
            name: 'Voz Clínica e Profissional',
            description:
              'Condicionamento vocal, conforto ao falar por longos períodos e reabilitação vocal.',
            highlight: 'Para professores e palestrantes',
            ctaLabel: 'Consultar horários',
          },
          {
            id: 'fop3',
            name: 'Audição e Escuta Ativa',
            description:
              'Treinamento auditivo e suporte à compreensão da fala em ambientes diversos.',
            highlight: 'Precisão auditiva',
            ctaLabel: 'Saber mais',
          },
          {
            id: 'fop4',
            name: 'Motricidade Orofacial e Fala Adulta',
            description:
              'Ajuste muscular e articulatório para deglutição, respiração nasal e clareza na fala.',
            highlight: 'Cuidado funcional',
            ctaLabel: 'Marcar consulta',
          },
        ],
      },
      differentialsSection: {
        title: 'Diferenciais {{EMPRESA}}',
        subtitle: 'Organização, silêncio e atenção dedicada.',
        items: [
          {
            id: 'fdp1',
            title: 'Planos individuais',
            description: 'Cada meta é definida conforme a idade, rotina e necessidade real.',
          },
          {
            id: 'fdp2',
            title: 'Devolutivas estruturadas',
            description: 'Relatórios e conversas claras para acompanhar cada etapa da evolução.',
          },
          {
            id: 'fdp3',
            title: 'Espaço acusticamente confortável',
            description: 'Ambiente calmo e livre de excesso de estímulos visuais ou sonoros.',
          },
          {
            id: 'fdp4',
            title: 'Orientações práticas',
            description: 'Sugestões simples para potencializar os estímulos entre uma sessão e outra.',
          },
        ],
      },
      gallerySection: {
        title: 'Ambientes e experiências',
        subtitle: 'Visualização ilustrativa da proposta clínica da {{EMPRESA}}.',
        items: [
          {
            id: 'fpg1',
            title: 'Estúdio de voz e fala',
            subtitle: 'Acústica equilibrada para exercícios vocais',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85',
              alt: 'Estúdio de terapia vocal',
              accentHex: '#5EEAD4',
              secondaryHex: '#0E313B',
              surfaceHex: '#0E313B',
              tone: 'dark',
              variant: 1,
            },
          },
          {
            id: 'fpg2',
            title: 'Espaço infantil acolhedor',
            subtitle: 'Materiais pedagógicos e lúdicos organizados',
            visual: {
              kind: 'photo',
              src: FONO_PHOTO,
              alt: 'Espaço infantil acolhedor na {{EMPRESA}}',
              accentHex: '#145365',
              secondaryHex: '#99F6E4',
              surfaceHex: '#ECF7F8',
              tone: 'light',
              objectPosition: 'right center',
            },
          },
          {
            id: 'fpg3',
            title: 'Atendimento a adultos',
            subtitle: 'Privacidade e foco em comunicação clara',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=85',
              alt: 'Consultório adulto',
              accentHex: '#2DD4BF',
              secondaryHex: '#145365',
              surfaceHex: '#103540',
              tone: 'dark',
              variant: 3,
            },
          },
          {
            id: 'fpg4',
            title: 'Avaliação e escuta',
            subtitle: 'Recepção calma e atendimento pontual',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85',
              alt: 'Recepção clínica tranquila',
              accentHex: '#0E7490',
              secondaryHex: '#BAE6FD',
              surfaceHex: '#F0F9FF',
              tone: 'light',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Etapas do atendimento',
        subtitle: 'Transparência desde o primeiro contato.',
        steps: [
          {
            stepNumber: '01',
            title: 'Agendamento',
            description: 'Escolha do melhor horário para avaliação presencial ou orientação inicial.',
          },
          {
            stepNumber: '02',
            title: 'Avaliação clínica',
            description: 'Aplicação de protocolos adequados à queixa e faixa etária.',
          },
          {
            stepNumber: '03',
            title: 'Plano terapêutico',
            description: 'Apresentação das recomendações e frequência de sessões.',
          },
          {
            stepNumber: '04',
            title: 'Acompanhamento',
            description: 'Evolução monitorada com reavaliações periódicas.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas comuns',
        items: [
          {
            question: 'Quanto dura a avaliação inicial na {{EMPRESA}}?',
            answer:
              'Os detalhes de duração e formato da avaliação são informados no momento do agendamento conforme a faixa etária.',
          },
          {
            question: 'É possível receber orientação para uso profissional da voz?',
            answer:
              'Sim, trabalhamos prevenção de fadiga vocal, respiração e articulação para quem utiliza a voz intensamente.',
          },
          {
            question: 'Vocês emitem relatórios para a escola quando necessário?',
            answer:
              'Sim, mediante autorização do responsável, elaboramos comunicações técnicas para alinhar o suporte escolar.',
          },
        ],
      },
      closingSection: {
        headline: 'Cuide da comunicação com a equipe da {{EMPRESA}}.',
        description: 'Solicite um horário para avaliação infantil ou adulta.',
        ctaLabel: 'Agendar avaliação',
      },
      footer: {
        tagline: '{{EMPRESA}} · Fonoaudiologia Clínica e Comunicação.',
        illustrativeContact: {
          locationLabel: 'Localização inserida na publicação oficial',
          scheduleLabel: 'Atendimento com agendamento prévio',
          channelLabel: 'Canal direto via WhatsApp',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Branco puro com acentos em azul-céu e verde-água, oferecendo leitura calma para pais e pacientes.',
      highlights: ['Estrutura leve e intuitiva', 'Foco em comunicação e acolhimento', 'Informações essenciais à vista'],
      palette: {
        pageBg: '#FFFFFF',
        surfaceBg: '#F6FAFB',
        surfaceAltBg: '#EDF6F6',
        textPrimary: '#13262C',
        textSecondary: '#465D63',
        textMuted: '#6D8389',
        accentBg: '#0284C7',
        accentText: '#0369A1',
        accentBorder: '#BAE6FD',
        accentSoftBg: '#E0F2FE',
        borderSubtle: '#E1ECEE',
        heroBg: '#FFFFFF',
        heroText: '#13262C',
        heroSubtext: '#4B636A',
        footerBg: '#F6FAFB',
        footerText: '#13262C',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: FONO_PHOTO,
        alt: 'Consultório de fonoaudiologia da {{EMPRESA}}',
        caption: 'Fala & Expressão',
        accentHex: '#0284C7',
        secondaryHex: '#6EE7B7',
        surfaceHex: '#F6FAFB',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Fonoaudiologia acolhedora para crianças e adultos.',
        subheadline:
          'Desenvolvimento da fala, linguagem, voz e audição com acompanhamento próximo na {{EMPRESA}}.',
        primaryCta: 'Agendar avaliação',
        visual: {
          kind: 'photo',
          src: FONO_PHOTO,
          alt: 'Ambiente acolhedor de fonoaudiologia da {{EMPRESA}}',
          caption: 'Comunicação Clara',
          accentHex: '#0284C7',
          secondaryHex: '#6EE7B7',
          surfaceHex: '#F6FAFB',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Apresentação',
        headline: 'Comunicação clara começa com escuta atenta.',
        paragraphs: [
          'A {{EMPRESA}} oferece atendimento direto e humanizado, acolhendo crianças, jovens e adultos em um ambiente tranquilo e bem estruturado.',
        ],
        illustrativeNote:
          'Texto demonstrativo: registro profissional e endereço oficial serão inseridos na publicação do site da {{EMPRESA}}.',
        visual: {
          kind: 'fono-acoustics',
          alt: 'Ondas acústicas minimalistas',
          caption: 'Voz e Audição',
          accentHex: '#0284C7',
          secondaryHex: '#99F6E4',
          surfaceHex: '#EDF6F6',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Atendimentos',
        subtitle: 'Frentes de cuidado da {{EMPRESA}}.',
        items: [
          {
            id: 'fm1',
            name: 'Linguagem e Fala Infantil',
            description: 'Estímulo à comunicação, pronúncia e compreensão.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'fm2',
            name: 'Cuidado com a Voz',
            description: 'Prevenção de desgaste e reabilitação vocal.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'fm3',
            name: 'Audição e Processamento',
            description: 'Habilidades auditivas para fala e aprendizagem.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'fm4',
            name: 'Motricidade Orofacial',
            description: 'Equilíbrio muscular para fala, respiração e deglutição.',
            ctaLabel: 'Agendar',
          },
        ],
      },
      differentialsSection: {
        title: 'Princípios',
        subtitle: 'Clareza e acolhimento.',
        items: [
          {
            id: 'fdm1',
            title: 'Atendimento individual',
            description: 'Respeito ao ritmo e perfil de cada paciente.',
          },
          {
            id: 'fdm2',
            title: 'Devolutiva simples',
            description: 'Explicações sem termos técnicos difíceis.',
          },
          {
            id: 'fdm3',
            title: 'Espaço tranquilo',
            description: 'Ambiente silencioso e agradável.',
          },
          {
            id: 'fdm4',
            title: 'Apoio à família',
            description: 'Dicas práticas para estimular em casa.',
          },
        ],
      },
      gallerySection: {
        title: 'Ambiente',
        subtitle: 'Visual ilustrativo da {{EMPRESA}}.',
        items: [
          {
            id: 'fmg1',
            title: 'Consultório iluminado',
            subtitle: 'Conforto visual e acústico',
            visual: {
              kind: 'photo',
              src: FONO_PHOTO,
              alt: 'Consultório iluminado da {{EMPRESA}}',
              accentHex: '#0284C7',
              secondaryHex: '#99F6E4',
              surfaceHex: '#F6FAFB',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'fmg2',
            title: 'Estímulo de linguagem',
            subtitle: 'Sessões planejadas para cada idade',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85',
              alt: 'Estímulo acústico minimalista',
              accentHex: '#0E7490',
              secondaryHex: '#6EE7B7',
              surfaceHex: '#EDF6F6',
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
            title: 'Contato',
            description: 'Solicite um horário para avaliação.',
          },
          {
            stepNumber: '02',
            title: 'Avaliação',
            description: 'Identificação das necessidades de fala, voz ou audição.',
          },
          {
            stepNumber: '03',
            title: 'Terapia',
            description: 'Acompanhamento contínuo com metas claras.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Atendem crianças e adultos?',
            answer: 'Sim, adaptamos a avaliação e os exercícios para cada idade.',
          },
          {
            question: 'Preciso de encaminhamento?',
            answer: 'Não é obrigatório para agendar a avaliação inicial.',
          },
          {
            question: 'Como agendar na {{EMPRESA}}?',
            answer: 'Use o botão de contato para verificar os horários disponíveis.',
          },
        ],
      },
      closingSection: {
        headline: 'Converse com a {{EMPRESA}}.',
        description: 'Agende uma avaliação fonoaudiológica para você ou sua família.',
        ctaLabel: 'Solicitar contato',
      },
      footer: {
        tagline: '{{EMPRESA}} · Fonoaudiologia.',
        illustrativeContact: {
          locationLabel: 'Endereço ilustrativo de demonstração',
          scheduleLabel: 'Hora marcada',
          channelLabel: 'Contato configurável',
        },
      },
    },
  },
};

export default bundle;
