import { CategoryBundle } from '../../types/simulator';

import TOURISM_PHOTO_ASSET from '../../assets/images/tourism_coastal_expedition_1797190932924.jpg.asset.json';
const TOURISM_PHOTO = TOURISM_PHOTO_ASSET.url;
const TOURISM_PHOTO_DETAIL_2 = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85';
import TOURISM_ALPINE_PHOTO_ASSET from '../../assets/images/tourism_alpine_vista_1797196176962.jpg.asset.json';
const TOURISM_ALPINE_PHOTO = TOURISM_ALPINE_PHOTO_ASSET.url;

const bundle: CategoryBundle = {
  id: 'turismo',
  name: 'Agências de turismo',
  segmentTag: 'Destinos, Pacotes e Roteiros',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Azul-oceano vibrante e areia solar com fotografia costeira real, foco em pacotes, destinos e cotação rápida.',
      highlights: ['Chamadas de destino e pacotes', 'Fotografia costeira de alto impacto', 'Roteiros nacionais e internacionais'],
      palette: {
        pageBg: '#F7FAFC',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EAF4F8',
        textPrimary: '#0B2239',
        textSecondary: '#334E68',
        textMuted: '#627D98',
        accentBg: '#0284C7',
        accentText: '#0369A1',
        accentBorder: '#BAE6FD',
        accentSoftBg: '#E0F2FE',
        borderSubtle: '#DCE8F0',
        heroBg: '#F0F8FC',
        heroText: '#0B2239',
        heroSubtext: '#3B5975',
        footerBg: '#091B2E',
        footerText: '#F0F7FA',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: TOURISM_PHOTO,
        alt: 'Enseada tropical com águas azul-turquesa e veleiro da {{EMPRESA}}',
        caption: 'Destinos & Experiências',
        accentHex: '#0284C7',
        secondaryHex: '#14B8A6',
        surfaceHex: '#EAF4F8',
        tone: 'light',
      },
      hero: {
        kicker: '{{EMPRESA}} · Agência de Viagens e Roteiros',
        headline: 'Roteiros sob medida e pacotes completos para viajar sem preocupações.',
        subheadline:
          'A {{EMPRESA}} organiza passagens, hospedagens, passeios e suporte de viagem para destinos nacionais e internacionais.',
        primaryCta: 'Consultar pacotes',
        secondaryCta: 'Conhecer destinos',
        visual: {
          kind: 'photo',
          src: TOURISM_PHOTO,
          alt: 'Paisagem costeira tropical com águas turquesa e falésias para viagens da {{EMPRESA}}',
          caption: 'Roteiros Selecionados · {{EMPRESA}}',
          accentHex: '#0284C7',
          secondaryHex: '#0D9488',
          surfaceHex: '#EAF4F8',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Consultoria de Viagem',
        headline: 'Cada viagem planejada para você aproveitar o destino, não a burocracia.',
        paragraphs: [
          'Na {{EMPRESA}}, selecionamos hospedagens verificadas, conexões inteligentes e passeios autênticos que fazem sentido para o seu estilo de viagem.',
          'Seja uma escapada de fim de semana, férias em família ou expedição internacional, cuidamos do roteiro ponta a ponta.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: pacotes sazonais, condições tarifárias e registros turísticos serão personalizados para a {{EMPRESA}}.',
        visual: {
          kind: 'photo',
          src: TOURISM_ALPINE_PHOTO,
          alt: 'Lago alpino turquesa cercado por pinheiros e montanhas para roteiros da {{EMPRESA}}',
          caption: 'Planejamento Ponta a Ponta · {{EMPRESA}}',
          accentHex: '#0284C7',
          secondaryHex: '#14B8A6',
          surfaceHex: '#F0F9FF',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      servicesSection: {
        title: 'Soluções de viagem',
        subtitle: 'Pacotes, roteiros e experiências organizados pela {{EMPRESA}}.',
        items: [
          {
            id: 'nacionais',
            name: 'Viagens Nacionais e Litoral',
            description:
              'Roteiros para praias, serras e destinos culturais do Brasil com aéreo, hospedagem e traslados.',
            highlight: 'Brasil completo',
            ctaLabel: 'Conhecer destinos',
          },
          {
            id: 'internacionais',
            name: 'Pacotes Internacionais',
            description:
              'Viagens para Europa, Américas, Caribe e destinos exóticos com assistência completa.',
            highlight: 'Assessoria de roteiro',
            ctaLabel: 'Consultar pacotes',
          },
          {
            id: 'personalizados',
            name: 'Roteiros Sob Medida',
            description:
              'Programação dia a dia desenhada de acordo com ritmo, interesses gastronômicos e orçamento.',
            highlight: 'Experiência autoral',
            ctaLabel: 'Solicitar orçamento',
          },
          {
            id: 'passeios',
            name: 'Passeios, Cruzeiros e Seguro Viagem',
            description:
              'Reserva antecipada de ingressos, passeios guiados de barco e cobertura de assistência.',
            highlight: 'Conveniência total',
            ctaLabel: 'Solicitar orçamento',
          },
        ],
      },
      differentialsSection: {
        title: 'Vantagens de viajar com a {{EMPRESA}}',
        subtitle: 'Curadoria humana antes e durante todo o percurso.',
        items: [
          {
            id: 'td1',
            title: 'Curadoria real de hospedagens',
            description: 'Opções alinhadas ao perfil da viagem: localização estratégica e bom custo-benefício.',
          },
          {
            id: 'td2',
            title: 'Roteiros sem correria',
            description: 'Tempo equilibrado entre passeios imperdíveis e momentos livres para explorar.',
          },
          {
            id: 'td3',
            title: 'Orçamentos transparentes',
            description: 'Detalhamento claro do que está incluído em cada proposta de viagem.',
          },
          {
            id: 'td4',
            title: 'Suporte ao viajante',
            description: 'Canal direto para ajustes de voos, orientações de embarque e dúvidas em viagem.',
          },
        ],
      },
      gallerySection: {
        title: 'Destinos e inspirações',
        subtitle: 'Experiências selecionadas pela {{EMPRESA}}.',
        items: [
          {
            id: 'trg1',
            title: 'Ilhas e passeios náuticos',
            subtitle: 'Águas cristalinas e travessias privativas ou em grupo',
            visual: {
              kind: 'photo',
              src: TOURISM_PHOTO,
              alt: 'Veleiro ancorado em enseada tropical',
              accentHex: '#0284C7',
              secondaryHex: '#14B8A6',
              surfaceHex: '#EAF4F8',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'trg2',
            title: 'Roteiros de arquipélago',
            subtitle: 'Combinações de praia, trilhas leves e gastronomia local',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=85',
              alt: 'Mapa estilizado de arquipélago turístico',
              accentHex: '#0EA5E9',
              secondaryHex: '#2DD4BF',
              surfaceHex: '#F0FDFA',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'trg3',
            title: 'Lagos alpinos e montanhas',
            subtitle: 'Roteiros internacionais entre bosques, picos e mirantes',
            visual: {
              kind: 'photo',
              src: TOURISM_ALPINE_PHOTO,
              alt: 'Lago de montanha azul-turquesa com píer de madeira',
              accentHex: '#0369A1',
              secondaryHex: '#38BDF8',
              surfaceHex: '#EFF6FF',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'trg4',
            title: 'Pôr do sol na costa',
            subtitle: 'Viagens românticas e férias em família',
            visual: {
              kind: 'photo',
              src: TOURISM_PHOTO_DETAIL_2,
              alt: 'Praia tropical cercada por vegetação',
              accentHex: '#0D9488',
              secondaryHex: '#38BDF8',
              surfaceHex: '#F0F9FF',
              tone: 'light',
              objectPosition: 'right bottom',
            },
          },
        ],
      },
      processSection: {
        title: 'Como planejar sua viagem',
        subtitle: 'Do sonho ao embarque com a {{EMPRESA}}.',
        steps: [
          {
            stepNumber: '01',
            title: 'Conte seu destino',
            description: 'Informe datas aproximadas, número de viajantes e estilo de hospedagem preferido.',
          },
          {
            stepNumber: '02',
            title: 'Receba opções',
            description: 'Apresentamos propostas personalizadas comparando voos, hotéis e passeios.',
          },
          {
            stepNumber: '03',
            title: 'Ajuste e confirme',
            description: 'Refinamos cada detalhe do roteiro e realizamos as emissões com segurança.',
          },
          {
            stepNumber: '04',
            title: 'Embarque tranquilo',
            description: 'Você viaja com vouchers organizados, roteiro digital e nosso contato de apoio.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas frequentes',
        items: [
          {
            question: 'A {{EMPRESA}} monta roteiros apenas com pacotes fechados?',
            answer:
              'Não. Além de pacotes prontos, desenhamos roteiros personalizados de acordo com suas datas e preferências.',
          },
          {
            question: 'Vocês atendem viagens nacionais e internacionais?',
            answer:
              'Sim, organizamos viagens por todo o Brasil e para destinos internacionais, incluindo orientações sobre documentação e seguro.',
          },
          {
            question: 'Como solicitar um orçamento sem compromisso?',
            answer:
              'Basta clicar em Solicitar orçamento e informar o destino desejado ou época prevista para viajar.',
          },
        ],
      },
      closingSection: {
        headline: 'Qual será o seu próximo destino com a {{EMPRESA}}?',
        description: 'Solicite um orçamento personalizado e conheça os pacotes disponíveis.',
        ctaLabel: 'Solicitar orçamento',
      },
      footer: {
        tagline: '{{EMPRESA}} · Agência de Turismo, Destinos e Experiências.',
        illustrativeContact: {
          locationLabel: 'Atendimento presencial e digital · Dados configurados na entrega',
          scheduleLabel: 'Consultoria de viagens com horário flexível',
          channelLabel: 'Cotações rápidas via WhatsApp',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Editorial de viagens de alto padrão em azul-oceano profundo e coral-dourado suave, evocando revistas internacionais de turismo.',
      highlights: ['Estética de revista internacional', 'Curadoria de destinos autorais', 'Experiência visual imersiva'],
      palette: {
        pageBg: '#F9F8F5',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#092436',
        textPrimary: '#091E2C',
        textSecondary: '#364B59',
        textMuted: '#687B87',
        accentBg: '#0C4A6E',
        accentText: '#0C4A6E',
        accentBorder: '#C7DCE6',
        accentSoftBg: '#E6F2F7',
        borderSubtle: '#E3E0D8',
        heroBg: '#071D2B',
        heroText: '#FAF9F5',
        heroSubtext: '#CBE0EA',
        footerBg: '#05141E',
        footerText: '#E6EFF3',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: TOURISM_ALPINE_PHOTO,
        alt: 'Paisagem alpina internacional para roteiros da {{EMPRESA}}',
        caption: 'Curadoria de Destinos',
        accentHex: '#38BDF8',
        secondaryHex: '#0C4A6E',
        surfaceHex: '#071D2B',
        tone: 'dark',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Viagens Autorais',
        headline: 'Viajar com profundidade, conforto e roteiros pensados só para você.',
        subheadline:
          'Na {{EMPRESA}}, transformamos desejos de viagem em itinerários exclusivos pelo Brasil e pelo mundo.',
        primaryCta: 'Conhecer destinos',
        secondaryCta: 'Solicitar orçamento',
        visual: {
          kind: 'photo',
          src: TOURISM_PHOTO,
          alt: 'Enseada tropical de cinema para roteiros exclusivos da {{EMPRESA}}',
          caption: 'Coleção de Destinos · {{EMPRESA}}',
          accentHex: '#38BDF8',
          secondaryHex: '#0C4A6E',
          surfaceHex: '#071D2B',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Curadoria {{EMPRESA}}',
        headline: 'Roteiros que revelam o melhor de cada lugar no tempo certo.',
        paragraphs: [
          'Mais do que emitir passagens, a {{EMPRESA}} projeta experiências: hotéis com identidade, passeios privativos, conexões bem pensadas e descobertas culturais.',
          'Atendemos viagens de lazer, lua de mel, férias em família e grupos com acompanhamento próximo.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: tarifas reais, bloqueios aéreos e contatos oficiais serão configurados na publicação da {{EMPRESA}}.',
        visual: {
          kind: 'photo',
          src: TOURISM_ALPINE_PHOTO,
          alt: 'Cenário de montanhas e lago para expedições personalizadas da {{EMPRESA}}',
          caption: 'Itinerários Personalizados · {{EMPRESA}}',
          accentHex: '#0C4A6E',
          secondaryHex: '#14B8A6',
          surfaceHex: '#EAF4F8',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      servicesSection: {
        title: 'Experiências e pacotes',
        subtitle: 'Formatos de viagem desenhados pela {{EMPRESA}}.',
        items: [
          {
            id: 'tp1',
            name: 'Roteiros Nacionais Exclusivos',
            description:
              'Litoral nordestino, chapadas, serras e destinos boutique com pousadas selecionadas e passeios guiados.',
            highlight: 'Curadoria Brasil',
            ctaLabel: 'Conhecer destinos',
          },
          {
            id: 'tp2',
            name: 'Grandes Viagens Internacionais',
            description:
              'Itinerários multi-cidades na Europa, Ásia, Américas e ilhas paradisíacas com logística completa.',
            highlight: 'Roteiro completo',
            ctaLabel: 'Consultar pacotes',
          },
          {
            id: 'tp3',
            name: 'Lua de Mel e Datas Especiais',
            description:
              'Hospedagens românticas, experiências gastronômicas e mimos alinhados ao casal.',
            highlight: 'Sob medida',
            ctaLabel: 'Solicitar orçamento',
          },
          {
            id: 'tp4',
            name: 'Cruzeiros, Passeios e Concierge',
            description:
              'Reservas de passeios náuticos, transfers privativos e suporte integral antes do embarque.',
            highlight: 'Assistência total',
            ctaLabel: 'Consultar pacotes',
          },
        ],
      },
      differentialsSection: {
        title: 'Por que planejar com a {{EMPRESA}}',
        subtitle: 'Tranquilidade em cada trecho da jornada.',
        items: [
          {
            id: 'tdp1',
            title: 'Consultoria especializada',
            description: 'Recomendações reais de época ideal, clima e localização de hospedagem.',
          },
          {
            id: 'tdp2',
            title: 'Roteiro organizado por dia',
            description: 'Documento claro com horários, vouchers e dicas práticas do destino.',
          },
          {
            id: 'tdp3',
            title: 'Parceiros selecionados',
            description: 'Operadoras e receptivos confiáveis em destinos nacionais e internacionais.',
          },
          {
            id: 'tdp4',
            title: 'Apoio durante a viagem',
            description: 'Atendimento humano para resolver imprevistos sem estresse.',
          },
        ],
      },
      gallerySection: {
        title: 'Vitrine de destinos',
        subtitle: 'Inspirações visuais da {{EMPRESA}}.',
        items: [
          {
            id: 'tpg1',
            title: 'Costas e travessias',
            subtitle: 'Baías preservadas e passeios exclusivos de barco',
            visual: {
              kind: 'photo',
              src: TOURISM_PHOTO,
              alt: 'Baía tropical com veleiro e falésias',
              accentHex: '#38BDF8',
              secondaryHex: '#0C4A6E',
              surfaceHex: '#071D2B',
              tone: 'dark',
              objectPosition: 'center',
            },
          },
          {
            id: 'tpg2',
            title: 'Rotas tropicais',
            subtitle: 'Planejamento marítimo e ilhas conectadas',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=85',
              alt: 'Arquipélago em azul profundo e turquesa',
              accentHex: '#2DD4BF',
              secondaryHex: '#0C4A6E',
              surfaceHex: '#092436',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'tpg3',
            title: 'Montanhas e lagos alpinos',
            subtitle: 'Itinerários internacionais desenhados conforme seu tempo',
            visual: {
              kind: 'photo',
              src: TOURISM_ALPINE_PHOTO,
              alt: 'Lago alpino cercado por picos nevados e pinheiros',
              accentHex: '#0C4A6E',
              secondaryHex: '#2DD4BF',
              surfaceHex: '#EAF4F8',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'tpg4',
            title: 'Praias e refúgios',
            subtitle: 'Descanso em cenários naturais preservados',
            visual: {
              kind: 'photo',
              src: TOURISM_PHOTO,
              alt: 'Praia de areia clara em enseada tropical',
              accentHex: '#38BDF8',
              secondaryHex: '#0F766E',
              surfaceHex: '#071D2B',
              tone: 'dark',
              objectPosition: 'left bottom',
            },
          },
        ],
      },
      processSection: {
        title: 'Etapas do atendimento',
        subtitle: 'Personalização com clareza do início ao retorno.',
        steps: [
          {
            stepNumber: '01',
            title: 'Briefing de viagem',
            description: 'Conversamos sobre destino, datas, estilo e expectativas.',
          },
          {
            stepNumber: '02',
            title: 'Curadoria de propostas',
            description: 'Selecionamos combinações de voos, hotéis e experiências.',
          },
          {
            stepNumber: '03',
            title: 'Emissão e roteiro',
            description: 'Formalização das reservas e entrega do guia completo da viagem.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Com quanta antecedência devo solicitar meu orçamento?',
            answer:
              'Quanto antes iniciar o planejamento, maior a variedade de hospedagens e tarifas disponíveis, especialmente em alta temporada.',
          },
          {
            question: 'Vocês incluem seguro viagem e passeios no pacote?',
            answer:
              'Sim, podemos integrar passagens, hotéis, traslados, passeios e seguro viagem em uma única proposta.',
          },
          {
            question: 'Como recebo os documentos da viagem?',
            answer:
              'Todos os bilhetes, reservas e orientações são entregues organizados em formato digital antes do embarque.',
          },
        ],
      },
      closingSection: {
        headline: 'Desenhe sua próxima viagem com a {{EMPRESA}}.',
        description: 'Fale com um consultor para consultar pacotes ou criar seu roteiro.',
        ctaLabel: 'Solicitar orçamento',
      },
      footer: {
        tagline: '{{EMPRESA}} · Agência de Turismo & Roteiros Exclusivos.',
        illustrativeContact: {
          locationLabel: 'Consultoria digital e presencial (dados ilustrativos)',
          scheduleLabel: 'Atendimento personalizado',
          channelLabel: 'Orçamentos diretos via WhatsApp',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Branco luminoso e azul-turquesa limpo, organizando pacotes, destinos e solicitação de orçamento sem poluição visual.',
      highlights: ['Diretório limpo de destinos', 'CTAs claros de cotação', 'Leitura ágil no mobile'],
      palette: {
        pageBg: '#FFFFFF',
        surfaceBg: '#F6FAFC',
        surfaceAltBg: '#EAF4F8',
        textPrimary: '#0D2130',
        textSecondary: '#3E5566',
        textMuted: '#6B8292',
        accentBg: '#0284C7',
        accentText: '#0369A1',
        accentBorder: '#BAE6FD',
        accentSoftBg: '#E0F2FE',
        borderSubtle: '#E1ECF2',
        heroBg: '#FFFFFF',
        heroText: '#0D2130',
        heroSubtext: '#475E6E',
        footerBg: '#F6FAFC',
        footerText: '#0D2130',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: TOURISM_ALPINE_PHOTO,
        alt: 'Visual de viagem internacional da {{EMPRESA}}',
        caption: 'Roteiros & Destinos',
        accentHex: '#0284C7',
        secondaryHex: '#2DD4BF',
        surfaceHex: '#F6FAFC',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Viagens bem planejadas, no Brasil e no mundo.',
        subheadline:
          'Pacotes completos, passeios e roteiros personalizados com atendimento direto na {{EMPRESA}}.',
        primaryCta: 'Consultar pacotes',
        visual: {
          kind: 'photo',
          src: TOURISM_ALPINE_PHOTO,
          alt: 'Lago alpino cristalino e montanhas para viagens da {{EMPRESA}}',
          caption: 'Destinos {{EMPRESA}}',
          accentHex: '#0284C7',
          secondaryHex: '#14B8A6',
          surfaceHex: '#F6FAFC',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Sobre a agência',
        headline: 'Planejamento simples para você focar apenas na experiência.',
        paragraphs: [
          'A {{EMPRESA}} cuida da pesquisa, comparação de horários e reservas para que você viaje com segurança e tranquilidade.',
        ],
        illustrativeNote:
          'Texto demonstrativo: ofertas vigentes e contatos oficiais serão inseridos na publicação do site da {{EMPRESA}}.',
        visual: {
          kind: 'turismo-compass',
          alt: 'Bússola minimalista de viagem',
          caption: 'Orientação Completa',
          accentHex: '#0284C7',
          secondaryHex: '#99F6E4',
          surfaceHex: '#EAF4F8',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Serviços',
        subtitle: 'Opções oferecidas pela {{EMPRESA}}.',
        items: [
          {
            id: 'tm1',
            name: 'Pacotes Nacionais',
            description: 'Praias, serras e capitais com aéreo e hospedagem.',
            ctaLabel: 'Conhecer destinos',
          },
          {
            id: 'tm2',
            name: 'Pacotes Internacionais',
            description: 'Viagens internacionais com roteiro estruturado.',
            ctaLabel: 'Consultar pacotes',
          },
          {
            id: 'tm3',
            name: 'Passeios e Experiências',
            description: 'Tours locais, barcos e ingressos antecipados.',
            ctaLabel: 'Solicitar orçamento',
          },
          {
            id: 'tm4',
            name: 'Roteiros Personalizados',
            description: 'Viagens desenhadas conforme seu orçamento e datas.',
            ctaLabel: 'Solicitar orçamento',
          },
        ],
      },
      differentialsSection: {
        title: 'Diferenciais',
        subtitle: 'Praticidade e suporte.',
        items: [
          {
            id: 'tdm1',
            title: 'Orçamento claro',
            description: 'Propostas comparáveis e sem letras miúdas.',
          },
          {
            id: 'tdm2',
            title: 'Atendimento humano',
            description: 'Conversa direta para adaptar o roteiro.',
          },
          {
            id: 'tdm3',
            title: 'Vouchers organizados',
            description: 'Tudo reunido para consulta fácil no celular.',
          },
          {
            id: 'tdm4',
            title: 'Suporte contínuo',
            description: 'Acompanhamento antes e durante a viagem.',
          },
        ],
      },
      gallerySection: {
        title: 'Inspirações',
        subtitle: 'Caminhos e paisagens da {{EMPRESA}}.',
        items: [
          {
            id: 'tmg1',
            title: 'Litoral tropical',
            subtitle: 'Destinos de sol, mar e passeios náuticos',
            visual: {
              kind: 'photo',
              src: TOURISM_PHOTO,
              alt: 'Costa tropical e águas claras',
              accentHex: '#0284C7',
              secondaryHex: '#2DD4BF',
              surfaceHex: '#F6FAFC',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'tmg2',
            title: 'Roteiros integrados',
            subtitle: 'Conexões e paradas planejadas',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=85',
              alt: 'Roteiro minimalista de ilhas',
              accentHex: '#0284C7',
              secondaryHex: '#5EEAD4',
              surfaceHex: '#EAF4F8',
              tone: 'light',
              variant: 2,
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona',
        subtitle: 'Três passos até o embarque.',
        steps: [
          {
            stepNumber: '01',
            title: 'Escolha o destino',
            description: 'Envie datas e preferência de viagem.',
          },
          {
            stepNumber: '02',
            title: 'Compare propostas',
            description: 'Receba opções de pacotes ou roteiro sob medida.',
          },
          {
            stepNumber: '03',
            title: 'Viaje tranquilo',
            description: 'Receba tudo emitido e conte com nosso suporte.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas comuns',
        items: [
          {
            question: 'Posso parcelar ou personalizar o pacote?',
            answer: 'As condições de pagamento e personalização são informadas na cotação.',
          },
          {
            question: 'Vocês indicam a melhor época para cada destino?',
            answer: 'Sim, orientamos sobre clima e sazonalidade antes da escolha.',
          },
          {
            question: 'Como pedir cotação na {{EMPRESA}}?',
            answer: 'Clique em Solicitar orçamento e informe seu destino e datas.',
          },
        ],
      },
      closingSection: {
        headline: 'Solicite sua cotação na {{EMPRESA}}.',
        description: 'Conheça destinos e pacotes disponíveis para a sua próxima viagem.',
        ctaLabel: 'Solicitar orçamento',
      },
      footer: {
        tagline: '{{EMPRESA}} · Agência de Turismo.',
        illustrativeContact: {
          locationLabel: 'Atendimento online e presencial (ilustrativo)',
          scheduleLabel: 'Cotações sob demanda',
          channelLabel: 'Contato direto via WhatsApp',
        },
      },
    },
  },
};

export default bundle;
