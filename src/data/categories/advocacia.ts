import { CategoryBundle } from '../../types/simulator';

import ADV_PHOTO_ASSET from '../../assets/images/adv_law_boardroom_1797196175847.jpg.asset.json';
const ADV_PHOTO = ADV_PHOTO_ASSET.url;

const bundle: CategoryBundle = {
  id: 'advocacia',
  name: 'Advocacia',
  segmentTag: 'Consultoria e Atuação Jurídica',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Estrutura institucional contemporânea em azul-marinho, branco e dourado discreto, com clareza técnica e sobriedade.',
      highlights: ['Sobriedade institucional contemporânea', 'Áreas de atuação organizadas', 'Comunicação jurídica ética'],
      palette: {
        pageBg: '#F8FAFC',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EFF3F8',
        textPrimary: '#0B162C',
        textSecondary: '#334155',
        textMuted: '#64748B',
        accentBg: '#102A4C',
        accentText: '#102A4C',
        accentBorder: '#CBD5E1',
        accentSoftBg: '#E7EEF6',
        borderSubtle: '#E2E8F0',
        heroBg: '#0B192E',
        heroText: '#F8FAFC',
        heroSubtext: '#CBD5E1',
        footerBg: '#07101F',
        footerText: '#E2E8F0',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: ADV_PHOTO,
        alt: 'Sala institucional de reuniões jurídicas da {{EMPRESA}}',
        caption: 'Atuação Jurídica & Ética',
        accentHex: '#C5A059',
        secondaryHex: '#1E3A5F',
        surfaceHex: '#0B192E',
        tone: 'dark',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Advocacia e Consultoria Jurídica',
        headline: 'Orientação jurídica técnica, clara e pautada pela ética profissional.',
        subheadline:
          'A {{EMPRESA}} atua com consultoria preventiva e acompanhamento jurídico personalizado para pessoas físicas e empresas.',
        primaryCta: 'Solicitar atendimento',
        secondaryCta: 'Áreas de atuação',
        visual: {
          kind: 'photo',
          src: ADV_PHOTO,
          alt: 'Sala reservada de reuniões e biblioteca jurídica da {{EMPRESA}}',
          caption: '{{EMPRESA}} · Rigor Técnico',
          accentHex: '#C9A45C',
          secondaryHex: '#1E3A5F',
          surfaceHex: '#0B192E',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Apresentação Institucional',
        headline: 'Análise criteriosa de cada demanda com transparência em todas as etapas.',
        paragraphs: [
          'A {{EMPRESA}} dedica-se à prestação de serviços jurídicos com foco em estudo técnico aprofundado, comunicação objetiva e respeito absoluto às normas éticas da advocacia.',
          'Cada caso é analisado de maneira individualizada para apresentar caminhos jurídicos possíveis, prazos processuais aplicáveis e orientações preventivas.',
        ],
        illustrativeNote:
          'Conteúdo meramente informativo e ilustrativo: número de inscrição na OAB, endereço profissional e equipe constarão na versão oficial da {{EMPRESA}}.',
        visual: {
          kind: 'adv-lex',
          alt: 'Equilíbrio e critério jurídico',
          caption: 'Consultoria Preventiva e Contenciosa',
          accentHex: '#102A4C',
          secondaryHex: '#C5A059',
          surfaceHex: '#F1F5F9',
          tone: 'light',
          variant: 2,
        },
      },
      servicesSection: {
        title: 'Áreas de atuação',
        subtitle: 'Frentes jurídicas apresentadas de forma informativa pela {{EMPRESA}}.',
        items: [
          {
            id: 'civil',
            name: 'Direito Civil e Contratos',
            description:
              'Elaboração, revisão e análise de contratos, responsabilidade civil e orientação em obrigações patrimoniais.',
            highlight: 'Preventivo e contencioso',
            ctaLabel: 'Solicitar consulta',
          },
          {
            id: 'empresarial',
            name: 'Consultoria Jurídica Empresarial',
            description:
              'Suporte jurídico contínuo para estruturação societária, governança contratual e mitigação de riscos.',
            highlight: 'Assessoria corporativa',
            ctaLabel: 'Agendar reunião',
          },
          {
            id: 'trabalho',
            name: 'Relações Trabalhistas',
            description:
              'Orientação técnica sobre compliance trabalhista, rotinas contratuais e acompanhamento de demandas.',
            highlight: 'Análise normativa',
            ctaLabel: 'Consultar atendimento',
          },
          {
            id: 'familia',
            name: 'Direito de Família e Sucessões',
            description:
              'Atendimento reservado em planejamento sucessório, inventários, partilhas e acordos familiares.',
            highlight: 'Atuação consensual e judicial',
            ctaLabel: 'Solicitar contato',
          },
        ],
      },
      differentialsSection: {
        title: 'Diretrizes de atuação da {{EMPRESA}}',
        subtitle: 'Compromisso com a seriedade técnica e a clareza no atendimento.',
        items: [
          {
            id: 'ad1',
            title: 'Comunicação acessível',
            description: 'Explicação objetiva de cenários jurídicos, documentos necessários e andamento das medidas.',
          },
          {
            id: 'ad2',
            title: 'Atuação preventiva',
            description: 'Análise prévia de riscos contratuais e operacionais antes da ocorrência de litígios.',
          },
          {
            id: 'ad3',
            title: 'Sigilo e urbanidade',
            description: 'Tratamento confidencial das informações apresentadas desde o primeiro contato.',
          },
          {
            id: 'ad4',
            title: 'Atendimento presencial e digital',
            description: 'Reuniões estruturadas conforme a conveniência e localização do cliente.',
          },
        ],
      },
      gallerySection: {
        title: 'Estrutura e ambiente profissional',
        subtitle: 'Representações visuais institucionais da {{EMPRESA}}.',
        items: [
          {
            id: 'ag1',
            title: 'Sala de reuniões e consultoria',
            subtitle: 'Ambiente reservado para análise documental',
            visual: {
              kind: 'photo',
              src: ADV_PHOTO,
              alt: 'Sala executiva de reuniões da {{EMPRESA}}',
              accentHex: '#C5A059',
              secondaryHex: '#102A4C',
              surfaceHex: '#0B192E',
              tone: 'dark',
              objectPosition: 'left center',
            },
          },
          {
            id: 'ag2',
            title: 'Estudo técnico e pareceres',
            subtitle: 'Pesquisa jurisprudencial e elaboração contratual',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85',
              alt: 'Símbolo institucional de equilíbrio jurídico',
              accentHex: '#102A4C',
              secondaryHex: '#C5A059',
              surfaceHex: '#EFF3F8',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'ag3',
            title: 'Mediação e resolução consensual',
            subtitle: 'Busca técnica por segurança jurídica nas tratativas',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              alt: 'Arquitetura institucional em azul-marinho',
              accentHex: '#1E3A5F',
              secondaryHex: '#B6934C',
              surfaceHex: '#F8FAFC',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'ag4',
            title: 'Consultoria digital',
            subtitle: 'Atendimento estruturado por videoconferência',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85',
              alt: 'Atendimento jurídico contemporâneo',
              accentHex: '#C9A45C',
              secondaryHex: '#1E293B',
              surfaceHex: '#0F172A',
              tone: 'dark',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona o atendimento',
        subtitle: 'Etapas organizadas para análise jurídica inicial.',
        steps: [
          {
            stepNumber: '01',
            title: 'Solicitação de contato',
            description: 'Envie um breve resumo do assunto e informe sua disponibilidade para atendimento.',
          },
          {
            stepNumber: '02',
            title: 'Triagem e reunião inicial',
            description: 'Conversa reservada para compreensão dos fatos e verificação de documentos relevantes.',
          },
          {
            stepNumber: '03',
            title: 'Parecer de viabilidade',
            description: 'Apresentação das alternativas jurídicas aplicáveis e condições de contratação de honorários.',
          },
          {
            stepNumber: '04',
            title: 'Acompanhamento contínuo',
            description: 'Condução técnica das medidas acordadas com atualização periódica ao cliente.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como agendar uma consulta jurídica na {{EMPRESA}}?',
            answer:
              'Utilize o botão de solicitação de atendimento para informar o tema geral e agendar horário presencial ou online.',
          },
          {
            question: 'Quais documentos devo separar para a primeira conversa?',
            answer:
              'Contratos, notificações, comprovantes ou registros relacionados à dúvida ajudam na análise inicial, sendo orientados previamente pela equipe.',
          },
          {
            question: 'O atendimento inicial garante um resultado específico?',
            answer:
              'Na advocacia ética, não se prometem resultados. A análise técnica aponta possibilidades jurídicas, riscos e estratégias adequadas ao caso concreto.',
          },
        ],
      },
      closingSection: {
        headline: 'Precisa de orientação jurídica? Fale com a {{EMPRESA}}.',
        description: 'Solicite um horário para apresentação da sua demanda em ambiente confidencial.',
        ctaLabel: 'Solicitar atendimento',
      },
      footer: {
        tagline: '{{EMPRESA}} · Advocacia e Consultoria Jurídica.',
        illustrativeContact: {
          locationLabel: 'Escritório e atendimento online · Dados reais inseridos na publicação',
          scheduleLabel: 'Atendimento mediante agendamento prévio',
          channelLabel: 'Conteúdo informativo em conformidade com a ética da advocacia',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Banca institucional em preto-obsidiana, azul-marinho profundo e ouro envelhecido com tipografia clássica de prestígio.',
      highlights: ['Preto, marinho e ouro discreto', 'Tipografia clássica editorial', 'Presença institucional de banca'],
      palette: {
        pageBg: '#F8F7F4',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#09111E',
        textPrimary: '#0A111D',
        textSecondary: '#333C4A',
        textMuted: '#656E7C',
        accentBg: '#9B7B38',
        accentText: '#8A6B2B',
        accentBorder: '#DFD2B5',
        accentSoftBg: '#F5EFE2',
        borderSubtle: '#E2DFD7',
        heroBg: '#060C16',
        heroText: '#F8F6F0',
        heroSubtext: '#CBD2DC',
        footerBg: '#050911',
        footerText: '#E2DFD7',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: ADV_PHOTO,
        alt: 'Ambiente institucional de prestígio da {{EMPRESA}}',
        caption: 'Autoridade & Rigor',
        accentHex: '#C9A45C',
        secondaryHex: '#0A1628',
        surfaceHex: '#060C16',
        tone: 'dark',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Advocacia Institucional',
        headline: 'Rigor jurídico, discrição e estratégia para decisões complexas.',
        subheadline:
          'A {{EMPRESA}} presta consultoria jurídica e representação técnica com solidez analítica e atendimento reservado.',
        primaryCta: 'Solicitar reunião',
        secondaryCta: 'Conhecer áreas',
        visual: {
          kind: 'photo',
          src: ADV_PHOTO,
          alt: 'Sala institucional de advocacia em madeira escura e azul-marinho da {{EMPRESA}}',
          caption: '{{EMPRESA}} · Consultoria Jurídica',
          accentHex: '#D4B472',
          secondaryHex: '#10243E',
          surfaceHex: '#060C16',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'A Banca',
        headline: 'Solidez técnica construída sobre estudo contínuo e ética.',
        paragraphs: [
          'A {{EMPRESA}} atua com foco na compreensão aprofundada dos interesses de seus clientes, oferecendo pareceres fundamentados e condução cuidadosa de cada demanda.',
          'Valorizamos a discrição, a previsibilidade na comunicação e o alinhamento estrito às regras éticas que regem a profissão.',
        ],
        illustrativeNote:
          'Aviso demonstrativo: número de registro na OAB, sócios e endereço oficial serão inseridos na publicação definitiva do site da {{EMPRESA}}.',
        visual: {
          kind: 'adv-columns',
          alt: 'Colunas clássicas em marfim e marinho',
          caption: 'Tradição e Atualização Normativa',
          accentHex: '#8A6B2B',
          secondaryHex: '#0A111D',
          surfaceHex: '#F3EFE6',
          tone: 'light',
          variant: 2,
        },
      },
      servicesSection: {
        title: 'Núcleos de atuação',
        subtitle: 'Especialidades conduzidas com atendimento personalizado na {{EMPRESA}}.',
        items: [
          {
            id: 'ap1',
            name: 'Direito Societário e Empresarial',
            description:
              'Estruturação de contratos comerciais, acordos entre sócios e assessoria preventiva para operações.',
            highlight: 'Governança e contratos',
            ctaLabel: 'Solicitar reunião',
          },
          {
            id: 'ap2',
            name: 'Contencioso Estratégico e Civil',
            description:
              'Acompanhamento técnico de disputas contratuais, responsabilidade civil e proteção patrimonial.',
            highlight: 'Análise processual',
            ctaLabel: 'Consultar atendimento',
          },
          {
            id: 'ap3',
            name: 'Planejamento Patrimonial e Sucessório',
            description:
              'Estruturação jurídica de sucessões, inventários e organização patrimonial familiar.',
            highlight: 'Discrição absoluta',
            ctaLabel: 'Agendar consulta',
          },
          {
            id: 'ap4',
            name: 'Consultoria Trabalhista Preventiva',
            description:
              'Adequação de rotinas internas, auditoria de passivos e representação em demandas trabalhistas.',
            highlight: 'Mitigação de riscos',
            ctaLabel: 'Solicitar contato',
          },
        ],
      },
      differentialsSection: {
        title: 'Princípios da {{EMPRESA}}',
        subtitle: 'Postura profissional e atenção aos detalhes.',
        items: [
          {
            id: 'adp1',
            title: 'Atendimento direto',
            description: 'Contato próximo com o advogado responsável pela análise do caso.',
          },
          {
            id: 'adp2',
            title: 'Confidencialidade estrita',
            description: 'Tratamento reservado de documentos empresariais e questões pessoais.',
          },
          {
            id: 'adp3',
            title: 'Transparência processual',
            description: 'Informação clara sobre etapas, prazos e cenários jurídicos possíveis.',
          },
          {
            id: 'adp4',
            title: 'Visão preventiva',
            description: 'Antecipação de vulnerabilidades contratuais antes que se tornem conflitos.',
          },
        ],
      },
      gallerySection: {
        title: 'Espaços e atmosfera',
        subtitle: 'Representação institucional do escritório {{EMPRESA}}.',
        items: [
          {
            id: 'apg1',
            title: 'Sala executiva',
            subtitle: 'Reuniões presenciais e conferências reservadas',
            visual: {
              kind: 'photo',
              src: ADV_PHOTO,
              alt: 'Sala executiva institucional da {{EMPRESA}}',
              accentHex: '#D4B472',
              secondaryHex: '#0A1628',
              surfaceHex: '#060C16',
              tone: 'dark',
              objectPosition: 'right center',
            },
          },
          {
            id: 'apg2',
            title: 'Biblioteca e pesquisa',
            subtitle: 'Fundamentação doutrinária e atualização legislativa',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85',
              alt: 'Equilíbrio jurídico em marfim e dourado',
              accentHex: '#8A6B2B',
              secondaryHex: '#102A4C',
              surfaceHex: '#F3EFE6',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'apg3',
            title: 'Núcleo corporativo',
            subtitle: 'Análise de contratos e operações societárias',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              alt: 'Arquitetura corporativa em azul-marinho',
              accentHex: '#C9A45C',
              secondaryHex: '#1E293B',
              surfaceHex: '#0C1626',
              tone: 'dark',
              variant: 3,
            },
          },
          {
            id: 'apg4',
            title: 'Atendimento reservado',
            subtitle: 'Privacidade e escuta qualificada',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85',
              alt: 'Composição institucional minimalista',
              accentHex: '#102A4C',
              secondaryHex: '#C9A45C',
              surfaceHex: '#F8F7F4',
              tone: 'light',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Protocolo de atendimento',
        subtitle: 'Organização e previsibilidade desde o primeiro contato.',
        steps: [
          {
            stepNumber: '01',
            title: 'Contato reservado',
            description: 'Solicitação de horário com breve indicação da área de interesse.',
          },
          {
            stepNumber: '02',
            title: 'Reunião diagnóstica',
            description: 'Exposição dos fatos e análise preliminar de documentação.',
          },
          {
            stepNumber: '03',
            title: 'Proposta técnica',
            description: 'Definição de escopo de trabalho e apresentação formal de honorários.',
          },
          {
            stepNumber: '04',
            title: 'Execução e reporte',
            description: 'Atuação jurídica acompanhada de comunicações regulares.',
          },
        ],
      },
      faqSection: {
        title: 'Esclarecimentos',
        items: [
          {
            question: 'A {{EMPRESA}} atua apenas de forma contenciosa?',
            answer:
              'Não. Grande parte do trabalho envolve consultoria preventiva, revisão contratual e composição consensual antes da via judicial.',
          },
          {
            question: 'Como são definidos os honorários?',
            answer:
              'Os honorários seguem a tabela referencial da seccional aplicável e a complexidade específica da demanda apresentada em reunião.',
          },
          {
            question: 'É possível realizar reuniões online?',
            answer:
              'Sim, realizamos atendimentos por videoconferência com a mesma formalidade e sigilo do atendimento presencial.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende uma conversa reservada com a {{EMPRESA}}.',
        description: 'Solicite contato para apresentar sua demanda à nossa equipe jurídica.',
        ctaLabel: 'Solicitar atendimento',
      },
      footer: {
        tagline: '{{EMPRESA}} · Sociedade de Advogados · Conteúdo Informativo.',
        illustrativeContact: {
          locationLabel: 'Sede física e atendimento nacional digital (ilustrativo)',
          scheduleLabel: 'Atendimento mediante agendamento',
          channelLabel: 'Publicidade informativa em respeito ao Código de Ética',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Tipografia clara sobre papel branco e azul-marinho sóbrio, ideal para advocacia boutique de alta legibilidade.',
      highlights: ['Legibilidade jurídica exemplar', 'Sem adornos excessivos', 'Contato objetivo e discreto'],
      palette: {
        pageBg: '#FFFFFF',
        surfaceBg: '#F8FAFC',
        surfaceAltBg: '#EFF2F6',
        textPrimary: '#0B1324',
        textSecondary: '#374151',
        textMuted: '#6B7280',
        accentBg: '#0F2342',
        accentText: '#0F2342',
        accentBorder: '#CBD5E1',
        accentSoftBg: '#EEF2F7',
        borderSubtle: '#E5E7EB',
        heroBg: '#FFFFFF',
        heroText: '#0B1324',
        heroSubtext: '#4B5563',
        footerBg: '#0B1324',
        footerText: '#F3F4F6',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: ADV_PHOTO,
        alt: 'Escritório de advocacia sóbrio e contemporâneo da {{EMPRESA}}',
        caption: 'Direito & Clareza',
        accentHex: '#0F2342',
        secondaryHex: '#B6934C',
        surfaceHex: '#F8FAFC',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Advocacia',
        headline: 'Consultoria jurídica objetiva, ética e transparente.',
        subheadline:
          'Atuação técnica em direito civil, contratual e empresarial na {{EMPRESA}}, com comunicação direta ao cliente.',
        primaryCta: 'Solicitar contato',
        visual: {
          kind: 'photo',
          src: ADV_PHOTO,
          alt: 'Ambiente reservado para consultoria jurídica da {{EMPRESA}}',
          caption: '{{EMPRESA}}',
          accentHex: '#0F2342',
          secondaryHex: '#B6934C',
          surfaceHex: '#F8FAFC',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Apresentação',
        headline: 'Direito explicado com clareza e responsabilidade.',
        paragraphs: [
          'A {{EMPRESA}} oferece atendimento jurídico direto, sem formalismos excessivos na comunicação, mantendo o rigor técnico exigido por cada questão.',
        ],
        illustrativeNote:
          'Texto demonstrativo: registro OAB e endereço real serão inseridos na publicação do site da {{EMPRESA}}.',
        visual: {
          kind: 'adv-columns',
          alt: 'Estrutura arquitetônica minimalista',
          caption: 'Rigor e Sobriedade',
          accentHex: '#0F2342',
          secondaryHex: '#CBD5E1',
          surfaceHex: '#EFF2F6',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Áreas de atuação',
        subtitle: 'Serviços informativos prestados pela {{EMPRESA}}.',
        items: [
          {
            id: 'am1',
            name: 'Contratos e Direito Civil',
            description: 'Elaboração, análise e acompanhamento de demandas civis.',
            ctaLabel: 'Consultar',
          },
          {
            id: 'am2',
            name: 'Direito Empresarial',
            description: 'Consultoria jurídica para rotinas e contratos de empresas.',
            ctaLabel: 'Consultar',
          },
          {
            id: 'am3',
            name: 'Família e Sucessões',
            description: 'Orientação jurídica em inventários, partilhas e acordos.',
            ctaLabel: 'Consultar',
          },
          {
            id: 'am4',
            name: 'Consultoria Preventiva',
            description: 'Pareceres técnicos para tomada de decisão segura.',
            ctaLabel: 'Consultar',
          },
        ],
      },
      differentialsSection: {
        title: 'Compromissos',
        subtitle: 'Postura ética e técnica.',
        items: [
          {
            id: 'adm1',
            title: 'Linguagem clara',
            description: 'Orientações compreensíveis sobre direitos e deveres.',
          },
          {
            id: 'adm2',
            title: 'Sigilo profissional',
            description: 'Proteção integral das informações confiadas ao escritório.',
          },
          {
            id: 'adm3',
            title: 'Atendimento pontual',
            description: 'Reuniões objetivas presenciais ou por vídeo.',
          },
          {
            id: 'adm4',
            title: 'Sem promessas irreais',
            description: 'Avaliação honesta dos riscos e caminhos disponíveis.',
          },
        ],
      },
      gallerySection: {
        title: 'Institucional',
        subtitle: 'Identidade visual sóbria da {{EMPRESA}}.',
        items: [
          {
            id: 'amg1',
            title: 'Escritório contemporâneo',
            subtitle: 'Sobriedade e organização para reuniões',
            visual: {
              kind: 'photo',
              src: ADV_PHOTO,
              alt: 'Sala contemporânea de advocacia da {{EMPRESA}}',
              accentHex: '#0F2342',
              secondaryHex: '#B6934C',
              surfaceHex: '#F8FAFC',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'amg2',
            title: 'Equilíbrio técnico',
            subtitle: 'Análise imparcial e fundamentada',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85',
              alt: 'Símbolo jurídico limpo',
              accentHex: '#0F2342',
              secondaryHex: '#CBD5E1',
              surfaceHex: '#EFF2F6',
              tone: 'light',
              variant: 2,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona',
        subtitle: 'Três passos para atendimento.',
        steps: [
          {
            stepNumber: '01',
            title: 'Contato',
            description: 'Informe o assunto e solicite horário.',
          },
          {
            stepNumber: '02',
            title: 'Análise inicial',
            description: 'Reunião para compreender a situação e os documentos.',
          },
          {
            stepNumber: '03',
            title: 'Encaminhamento',
            description: 'Apresentação das opções jurídicas e proposta.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como solicitar atendimento na {{EMPRESA}}?',
            answer: 'Clique no botão de contato para agendar uma conversa inicial.',
          },
          {
            question: 'Atendem empresas e pessoas físicas?',
            answer: 'Sim, conforme as áreas de atuação informadas no site.',
          },
          {
            question: 'Há atendimento online?',
            answer: 'Sim, por videochamada mediante agendamento prévio.',
          },
        ],
      },
      closingSection: {
        headline: 'Fale com a {{EMPRESA}}.',
        description: 'Agende sua consulta jurídica inicial.',
        ctaLabel: 'Solicitar contato',
      },
      footer: {
        tagline: '{{EMPRESA}} · Advocacia.',
        illustrativeContact: {
          locationLabel: 'Endereço ilustrativo · Registro OAB configurado na entrega',
          scheduleLabel: 'Agendamento prévio',
          channelLabel: 'Atendimento informativo ético',
        },
      },
    },
  },
};

export default bundle;
