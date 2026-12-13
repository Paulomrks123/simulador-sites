import { CategoryBundle } from '../../types/simulator';

import HOTEL_PHOTO_ASSET from '../../assets/images/hotel_boutique_resort_1797190932014.jpg.asset.json';
const HOTEL_PHOTO = HOTEL_PHOTO_ASSET.url;
const HOTEL_PHOTO_DETAIL_2 = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85';
import HOTEL_SUITE_PHOTO_ASSET from '../../assets/images/hotel_luxury_suite_1797196175728.jpg.asset.json';
const HOTEL_SUITE_PHOTO = HOTEL_SUITE_PHOTO_ASSET.url;

const bundle: CategoryBundle = {
  id: 'hoteis',
  name: 'Hotéis e pousadas',
  segmentTag: 'Hospitalidade e Hospedagem',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Visual acolhedor em areia, verde-oliva e azul-sereno com fotografia real de piscina e reservas diretas em destaque.',
      highlights: ['Botões claros de reserva direta', 'Vitrine de suítes e lazer', 'Fotografia arquitetônica real'],
      palette: {
        pageBg: '#FAF8F5',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#EFF3F0',
        textPrimary: '#1A2421',
        textSecondary: '#3E4B46',
        textMuted: '#6A7671',
        accentBg: '#1F4E5F',
        accentText: '#1B4655',
        accentBorder: '#C5D8D6',
        accentSoftBg: '#E6F0F1',
        borderSubtle: '#E6E1D8',
        heroBg: '#F4EFE8',
        heroText: '#1A2421',
        heroSubtext: '#46544F',
        footerBg: '#14262B',
        footerText: '#F3EFE9',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: HOTEL_PHOTO,
        alt: 'Piscina e fachada de pedra de hotel boutique para {{EMPRESA}}',
        caption: 'Hospitalidade & Lazer',
        accentHex: '#1F4E5F',
        secondaryHex: '#D8C7AE',
        surfaceHex: '#F4EFE8',
        tone: 'light',
      },
      hero: {
        kicker: '{{EMPRESA}} · Hospedagem e Refúgio',
        headline: 'Dias de descanso, conforto e hospitalidade pensados nos detalhes.',
        subheadline:
          'Na {{EMPRESA}}, cada estadia combina acomodações amplas, áreas de lazer integradas à natureza e atendimento próximo para sua viagem.',
        primaryCta: 'Consultar disponibilidade',
        secondaryCta: 'Conhecer acomodações',
        visual: {
          kind: 'photo',
          src: HOTEL_PHOTO,
          alt: 'Piscina com borda infinita e áreas externas da {{EMPRESA}}',
          caption: 'Área Externa e Piscina · {{EMPRESA}}',
          accentHex: '#1F4E5F',
          secondaryHex: '#D9C3A3',
          surfaceHex: '#F4EFE8',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'A Hospedagem',
        headline: 'Um refúgio tranquilo para desacelerar sem abrir mão do conforto.',
        paragraphs: [
          'A {{EMPRESA}} foi planejada para receber casais, famílias e viajantes que buscam tranquilidade, boa gastronomia matinal e espaços ao ar livre.',
          'Da arquitetura em tons naturais à organização das suítes, cada ambiente convida a aproveitar o tempo sem pressa.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: localização exata, políticas de check-in e tarifas reais serão configuradas para a {{EMPRESA}}.',
        visual: {
          kind: 'photo',
          src: HOTEL_SUITE_PHOTO,
          alt: 'Suíte boutique ampla com enxoval branco, pedra natural e varanda na {{EMPRESA}}',
          caption: 'Suítes e Conforto · {{EMPRESA}}',
          accentHex: '#1F4E5F',
          secondaryHex: '#C5A880',
          surfaceHex: '#F3EFE7',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      servicesSection: {
        title: 'Acomodações e comodidades',
        subtitle: 'Opções de hospedagem e estrutura disponíveis na {{EMPRESA}}.',
        items: [
          {
            id: 'suite-jardim',
            name: 'Suíte Jardim com Varanda',
            description:
              'Acomodação térrea com enxoval macio, varanda privativa e vista para o paisagismo.',
            highlight: 'Ideal para casais',
            ctaLabel: 'Consultar disponibilidade',
          },
          {
            id: 'suite-vista',
            name: 'Suíte Superior Vista Piscina',
            description:
              'Ambiente amplo com iluminação natural, espaço de descanso e amenities selecionados.',
            highlight: 'Conforto ampliado',
            ctaLabel: 'Solicitar reserva',
          },
          {
            id: 'chale-familia',
            name: 'Acomodação Família',
            description:
              'Configuração flexível de camas e área de estar integrada para estadias com mais espaço.',
            highlight: 'Para famílias e grupos',
            ctaLabel: 'Conhecer acomodações',
          },
          {
            id: 'experiencias',
            name: 'Lazer, Piscina e Café da Manhã',
            description:
              'Áreas externas para descanso, piscina climatizada ou natural e mesa matinal com itens frescos.',
            highlight: 'Incluso na estadia',
            ctaLabel: 'Consultar disponibilidade',
          },
        ],
      },
      differentialsSection: {
        title: 'O que torna a estadia na {{EMPRESA}} especial',
        subtitle: 'Comodidades pensadas para o bem-estar durante toda a viagem.',
        items: [
          {
            id: 'hd1',
            title: 'Reserva direta facilitada',
            description: 'Atendimento ágil para tirar dúvidas sobre datas, quartos e solicitações especiais.',
          },
          {
            id: 'hd2',
            title: 'Áreas ao ar livre',
            description: 'Jardins, espreguiçadeiras e cantos tranquilos para leitura ou contemplação.',
          },
          {
            id: 'hd3',
            title: 'Conforto térmico e acústico',
            description: 'Quartos preparados para noites silenciosas e descanso reparador.',
          },
          {
            id: 'hd4',
            title: 'Hospitalidade acolhedora',
            description: 'Dicas locais de passeios e atenção personalizada durante a hospedagem.',
          },
        ],
      },
      gallerySection: {
        title: 'Conheça os ambientes',
        subtitle: 'Mostra visual ilustrativa da estrutura da {{EMPRESA}}.',
        items: [
          {
            id: 'hg1',
            title: 'Piscina e deck de pedra',
            subtitle: 'Fim de tarde ao ar livre entre oliveiras e espreguiçadeiras',
            visual: {
              kind: 'photo',
              src: HOTEL_PHOTO,
              alt: 'Piscina externa e espreguiçadeiras ao entardecer',
              accentHex: '#1F4E5F',
              secondaryHex: '#D8C7AE',
              surfaceHex: '#F4EFE8',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'hg2',
            title: 'Fachada e varandas',
            subtitle: 'Arquitetura natural integrada à paisagem',
            visual: {
              kind: 'photo',
              src: HOTEL_PHOTO_DETAIL_2,
              alt: 'Fachada em pedra natural com varandas',
              accentHex: '#1F4E5F',
              secondaryHex: '#C2A882',
              surfaceHex: '#F4EFE8',
              tone: 'light',
              objectPosition: 'right top',
            },
          },
          {
            id: 'hg3',
            title: 'Suítes em linho e pedra natural',
            subtitle: 'Design interno claro e aconchegante com varanda',
            visual: {
              kind: 'photo',
              src: HOTEL_SUITE_PHOTO,
              alt: 'Quarto de suíte boutique com cama king e terraço ensolarado',
              accentHex: '#1F4E5F',
              secondaryHex: '#B69B74',
              surfaceHex: '#F3EFE7',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'hg4',
            title: 'Terraço de descanso',
            subtitle: 'Espaço reservado para café da manhã e leitura',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
              alt: 'Ilustração arquitetônica de terraço e jardim',
              accentHex: '#3D6150',
              secondaryHex: '#D8C7AE',
              surfaceHex: '#EFF3F0',
              tone: 'light',
              variant: 3,
            },
          },
        ],
      },
      processSection: {
        title: 'Como solicitar sua reserva',
        subtitle: 'Planeje sua estadia na {{EMPRESA}} em poucos passos.',
        steps: [
          {
            stepNumber: '01',
            title: 'Escolha as datas',
            description: 'Informe o período desejado de entrada e saída e o número de hóspedes.',
          },
          {
            stepNumber: '02',
            title: 'Selecione a acomodação',
            description: 'Apresentamos as suítes disponíveis com fotos reais e condições da diária.',
          },
          {
            stepNumber: '03',
            title: 'Confirme a reserva',
            description: 'Finalize os dados de hospedagem com atendimento direto e transparente.',
          },
          {
            stepNumber: '04',
            title: 'Aproveite a chegada',
            description: 'Receba orientações de rota e prepare-se para descansar.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas sobre a hospedagem',
        items: [
          {
            question: 'Quais são os horários de check-in e check-out na {{EMPRESA}}?',
            answer:
              'Os horários padrão e possibilidades de entrada antecipada ou saída tardia são informados no momento da consulta de disponibilidade.',
          },
          {
            question: 'O café da manhã está incluído nas diárias?',
            answer:
              'Informamos todos os itens incluídos em cada categoria de tarifa ao consultar suas datas.',
          },
          {
            question: 'A {{EMPRESA}} possui estacionamento ou comodidades extras?',
            answer:
              'Os detalhes reais de estacionamento, Wi-Fi, política pet e acessibilidade são exibidos conforme a estrutura oficial do estabelecimento.',
          },
        ],
      },
      closingSection: {
        headline: 'Planeje seus próximos dias de descanso na {{EMPRESA}}.',
        description: 'Consulte datas disponíveis e solicite sua reserva diretamente.',
        ctaLabel: 'Solicitar reserva',
      },
      footer: {
        tagline: '{{EMPRESA}} · Hospitalidade, Acomodações e Experiências.',
        illustrativeContact: {
          locationLabel: 'Localização e mapa inseridos na publicação do site',
          scheduleLabel: 'Central de reservas com atendimento direto',
          channelLabel: 'Consulta de disponibilidade pelo WhatsApp',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Experiência de resort boutique em tom noturno-oliva e pedra quente, com fotografia cinematográfica e apelo de refúgio exclusivo.',
      highlights: ['Editorial de hotelaria boutique', 'Fotografia hero cinematográfica', 'Chamadas de reserva exclusivas'],
      palette: {
        pageBg: '#F7F4EE',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#192622',
        textPrimary: '#18201D',
        textSecondary: '#414B47',
        textMuted: '#6D7672',
        accentBg: '#233B34',
        accentText: '#233B34',
        accentBorder: '#D4CBBF',
        accentSoftBg: '#EAE5DB',
        borderSubtle: '#E3DDD2',
        heroBg: '#121C19',
        heroText: '#FAF7F0',
        heroSubtext: '#D3D9D6',
        footerBg: '#0D1512',
        footerText: '#ECE7DE',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: HOTEL_SUITE_PHOTO,
        alt: 'Suíte exclusiva de hotel boutique para {{EMPRESA}}',
        caption: 'Refúgio & Arquitetura',
        accentHex: '#D1B382',
        secondaryHex: '#233B34',
        surfaceHex: '#121C19',
        tone: 'dark',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}} · Boutique Stay & Sanctuary',
        headline: 'Onde a arquitetura acolhedora encontra a calma da natureza.',
        subheadline:
          'Descubra suítes reservadas, piscina ao ar livre e uma hospitalidade atenta na {{EMPRESA}}.',
        primaryCta: 'Solicitar reserva',
        secondaryCta: 'Conhecer acomodações',
        visual: {
          kind: 'photo',
          src: HOTEL_PHOTO,
          alt: 'Hotel boutique {{EMPRESA}} com piscina e jardim ao pôr do sol',
          caption: 'Experiência {{EMPRESA}}',
          accentHex: '#D1B382',
          secondaryHex: '#192622',
          surfaceHex: '#121C19',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'A Experiência',
        headline: 'Uma estadia desenhada para quem valoriza silêncio, charme e autenticidade.',
        paragraphs: [
          'Cada canto da {{EMPRESA}} convida a diminuir o ritmo: materiais naturais, luz suave de fim de tarde e áreas pensadas para conviver ou simplesmente descansar.',
          'Mais do que uma diária, entregamos uma pausa memorável com atendimento próximo da reserva ao check-out.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: endereço, roteiro de chegada e fotos reais de cada quarto serão publicados no site oficial da {{EMPRESA}}.',
        visual: {
          kind: 'photo',
          src: HOTEL_SUITE_PHOTO,
          alt: 'Interior de suíte master com luz natural na {{EMPRESA}}',
          caption: 'Hospitalidade Autêntica · {{EMPRESA}}',
          accentHex: '#233B34',
          secondaryHex: '#C9AE82',
          surfaceHex: '#EFE9DE',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      servicesSection: {
        title: 'Suítes e vivências',
        subtitle: 'Conheça as categorias de hospedagem e estrutura da {{EMPRESA}}.',
        items: [
          {
            id: 'hp1',
            name: 'Suíte Master com Terraço',
            description:
              'Espaço generoso, decoração em linho e madeira natural, varanda privativa e banho relaxante.',
            highlight: 'Categoria destaque',
            ctaLabel: 'Solicitar reserva',
          },
          {
            id: 'hp2',
            name: 'Suíte Bosque e Jardim',
            description:
              'Privacidade cercada por verde, cama king e iluminação acolhedora para finais de semana.',
            highlight: 'Refúgio a dois',
            ctaLabel: 'Consultar disponibilidade',
          },
          {
            id: 'hp3',
            name: 'Piscina, Pergolado e Solário',
            description:
              'Área externa ampla com espreguiçadeiras e vista aberta para aproveitar todo o dia.',
            highlight: 'Lazer completo',
            ctaLabel: 'Conhecer acomodações',
          },
          {
            id: 'hp4',
            name: 'Experiências Gastronômicas e Locais',
            description:
              'Café da manhã artesanal, cestas de piquenique ou curadoria de passeios na região.',
            highlight: 'Sob consulta',
            ctaLabel: 'Consultar disponibilidade',
          },
        ],
      },
      differentialsSection: {
        title: 'Detalhes que ficam na memória',
        subtitle: 'Hospitalidade cuidadosa em cada momento da estadia.',
        items: [
          {
            id: 'hdp1',
            title: 'Reserva sem intermediários',
            description: 'Canal direto com a equipe da {{EMPRESA}} para alinhar preferências da viagem.',
          },
          {
            id: 'hdp2',
            title: 'Arquitetura integrada',
            description: 'Pedra, madeira e vegetação criando frescor e charme natural.',
          },
          {
            id: 'hdp3',
            title: 'Atendimento atencioso',
            description: 'Equipe disponível para organizar detalhes de ocasiões especiais.',
          },
          {
            id: 'hdp4',
            title: 'Ambiente exclusivo',
            description: 'Número controlado de acomodações para preservar tranquilidade.',
          },
        ],
      },
      gallerySection: {
        title: 'Galeria da propriedade',
        subtitle: 'Imagens e composições ilustrativas da {{EMPRESA}}.',
        items: [
          {
            id: 'hpg1',
            title: 'Fim de tarde na piscina',
            subtitle: 'Espelho d’água cercado por jardins e pedra natural',
            visual: {
              kind: 'photo',
              src: HOTEL_PHOTO,
              alt: 'Piscina ao entardecer com hóspedes descansando',
              accentHex: '#D1B382',
              secondaryHex: '#192622',
              surfaceHex: '#121C19',
              tone: 'dark',
              objectPosition: 'center',
            },
          },
          {
            id: 'hpg2',
            title: 'Suítes master e enxoval',
            subtitle: 'Interiores serenos em tons neutros e pedra natural',
            visual: {
              kind: 'photo',
              src: HOTEL_SUITE_PHOTO,
              alt: 'Suíte boutique em tons neutros com varanda privativa',
              accentHex: '#233B34',
              secondaryHex: '#D1B382',
              surfaceHex: '#F3EFE7',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'hpg3',
            title: 'Jardins e pergolado',
            subtitle: 'Sombra natural e leitura ao ar livre',
            visual: {
              kind: 'photo',
              src: HOTEL_PHOTO,
              alt: 'Pergolado e oliveiras no jardim do hotel',
              accentHex: '#C9AE82',
              secondaryHex: '#233B34',
              surfaceHex: '#192622',
              tone: 'dark',
              objectPosition: 'left center',
            },
          },
          {
            id: 'hpg4',
            title: 'Terraço privativo',
            subtitle: 'Vista aberta para momentos de descanso',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
              alt: 'Terraço exclusivo de pousada boutique',
              accentHex: '#D1B382',
              secondaryHex: '#2C473E',
              surfaceHex: '#15211D',
              tone: 'dark',
              variant: 4,
            },
          },
        ],
      },
      processSection: {
        title: 'Reserva simplificada',
        subtitle: 'Do primeiro contato à confirmação da sua suíte.',
        steps: [
          {
            stepNumber: '01',
            title: 'Consulta de datas',
            description: 'Informe check-in, check-out e quantidade de hóspedes.',
          },
          {
            stepNumber: '02',
            title: 'Indicação de suítes',
            description: 'Receba opções disponíveis, fotos e valores transparentes.',
          },
          {
            stepNumber: '03',
            title: 'Solicitação de reserva',
            description: 'Confirme sua hospedagem com orientações de chegada.',
          },
        ],
      },
      faqSection: {
        title: 'Informações úteis',
        items: [
          {
            question: 'Posso consultar tarifas para feriados e datas especiais?',
            answer:
              'Sim, basta clicar em Consultar disponibilidade e informar as datas pretendidas para receber a cotação atualizada.',
          },
          {
            question: 'A {{EMPRESA}} aceita reservas para grupos ou eventos intimistas?',
            answer:
              'Consulte nossa equipe para verificar a disponibilidade de múltiplos quartos nas mesmas datas.',
          },
          {
            question: 'Como funciona a política de cancelamento?',
            answer:
              'As regras de alteração e cancelamento são enviadas por escrito antes da confirmação da reserva.',
          },
        ],
      },
      closingSection: {
        headline: 'Reserve sua próxima estadia na {{EMPRESA}}.',
        description: 'Consulte disponibilidade de suítes e garanta sua reserva direta.',
        ctaLabel: 'Consultar disponibilidade',
      },
      footer: {
        tagline: '{{EMPRESA}} · Hotelaria Boutique & Refúgio.',
        illustrativeContact: {
          locationLabel: 'Localização e coordenadas inseridas na versão oficial',
          scheduleLabel: 'Recepção e reservas diretas',
          channelLabel: 'Atendimento imediato via WhatsApp',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Bege-claro, branco e azul-costeiro com foco direto nas acomodações, comodidades e consulta rápida de vagas.',
      highlights: ['Catálogo limpo de quartos', 'Leitura rápida no celular', 'Botões diretos de disponibilidade'],
      palette: {
        pageBg: '#FCFBF8',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#F2F5F4',
        textPrimary: '#1A2628',
        textSecondary: '#475557',
        textMuted: '#738082',
        accentBg: '#255C6B',
        accentText: '#1E4E5B',
        accentBorder: '#C7DADE',
        accentSoftBg: '#E8F1F3',
        borderSubtle: '#E6E3DC',
        heroBg: '#FCFBF8',
        heroText: '#1A2628',
        heroSubtext: '#4E5D5F',
        footerBg: '#F2F0EA',
        footerText: '#1A2628',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: HOTEL_SUITE_PHOTO,
        alt: 'Suíte minimalista luminosa para {{EMPRESA}}',
        caption: 'Descanso & Simplicidade',
        accentHex: '#255C6B',
        secondaryHex: '#D5C7B2',
        surfaceHex: '#F2F5F4',
        tone: 'light',
        objectPosition: 'center',
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Hospedagem tranquila, confortável e sem complicação.',
        subheadline:
          'Conheça as acomodações e consulte a disponibilidade da {{EMPRESA}} para sua próxima viagem.',
        primaryCta: 'Consultar disponibilidade',
        visual: {
          kind: 'photo',
          src: HOTEL_SUITE_PHOTO,
          alt: 'Suíte confortável e iluminada da {{EMPRESA}}',
          caption: '{{EMPRESA}} · Acomodações',
          accentHex: '#255C6B',
          secondaryHex: '#D5C7B2',
          surfaceHex: '#F2F5F4',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Sobre',
        headline: 'O essencial para descansar bem.',
        paragraphs: [
          'A {{EMPRESA}} oferece quartos confortáveis, áreas externas agradáveis e atendimento direto para tornar sua reserva simples desde o primeiro clique.',
        ],
        illustrativeNote:
          'Demonstração ilustrativa: localização exata, regras de hospedagem e tarifas reais serão adicionadas na publicação da {{EMPRESA}}.',
        visual: {
          kind: 'hotel-suite',
          alt: 'Ilustração minimalista de suíte',
          caption: 'Conforto Essencial',
          accentHex: '#255C6B',
          secondaryHex: '#DFD6C7',
          surfaceHex: '#FAF7F0',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Acomodações',
        subtitle: 'Categorias disponíveis na {{EMPRESA}}.',
        items: [
          {
            id: 'hm1',
            name: 'Quarto Standard Casal',
            description: 'Conforto prático, cama aconchegante e banheiro privativo.',
            ctaLabel: 'Consultar disponibilidade',
          },
          {
            id: 'hm2',
            name: 'Suíte Varanda',
            description: 'Espaço extra com área externa privativa e vista agradável.',
            ctaLabel: 'Solicitar reserva',
          },
          {
            id: 'hm3',
            name: 'Acomodação Família',
            description: 'Ambiente amplo preparado para receber até quatro pessoas.',
            ctaLabel: 'Conhecer acomodações',
          },
          {
            id: 'hm4',
            name: 'Estrutura e Lazer',
            description: 'Piscina, jardim e espaço de café da manhã incluídos.',
            ctaLabel: 'Consultar disponibilidade',
          },
        ],
      },
      differentialsSection: {
        title: 'Comodidades',
        subtitle: 'Tudo o que importa durante a estadia.',
        items: [
          {
            id: 'hdm1',
            title: 'Reserva direta',
            description: 'Negociação transparente e confirmação rápida.',
          },
          {
            id: 'hdm2',
            title: 'Limpeza cuidadosa',
            description: 'Enxoval higienizado e ambientes arejados.',
          },
          {
            id: 'hdm3',
            title: 'Área externa arborizada',
            description: 'Contato com o verde e piscina ao ar livre.',
          },
          {
            id: 'hdm4',
            title: 'Atendimento próximo',
            description: 'Apoio para dicas de deslocamento e passeios.',
          },
        ],
      },
      gallerySection: {
        title: 'Espaços',
        subtitle: 'Olhar direto para os ambientes da {{EMPRESA}}.',
        items: [
          {
            id: 'hmg1',
            title: 'Piscina e jardim',
            subtitle: 'Área de convivência e descanso',
            visual: {
              kind: 'photo',
              src: HOTEL_PHOTO,
              alt: 'Piscina e jardim da {{EMPRESA}}',
              accentHex: '#255C6B',
              secondaryHex: '#D5C7B2',
              surfaceHex: '#F2F5F4',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'hmg2',
            title: 'Arquitetura das suítes',
            subtitle: 'Linhas leves e luz natural',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
              alt: 'Terraço e arquitetura leve',
              accentHex: '#255C6B',
              secondaryHex: '#C2D4D6',
              surfaceHex: '#F2F5F4',
              tone: 'light',
              variant: 2,
            },
          },
        ],
      },
      processSection: {
        title: 'Como reservar',
        subtitle: 'Simples e rápido.',
        steps: [
          {
            stepNumber: '01',
            title: 'Informe as datas',
            description: 'Envie o período e quantidade de hóspedes.',
          },
          {
            stepNumber: '02',
            title: 'Escolha o quarto',
            description: 'Veja disponibilidade e tarifa vigente.',
          },
          {
            stepNumber: '03',
            title: 'Confirme',
            description: 'Garanta sua hospedagem na {{EMPRESA}}.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como verifico vagas na {{EMPRESA}}?',
            answer: 'Clique em Consultar disponibilidade para falar com a recepção.',
          },
          {
            question: 'Há opções para famílias?',
            answer: 'Sim, possuímos acomodações configuráveis conforme o número de pessoas.',
          },
          {
            question: 'O café da manhã está incluso?',
            answer: 'Informamos todas as comodidades incluídas na cotação das datas.',
          },
        ],
      },
      closingSection: {
        headline: 'Consulte vagas na {{EMPRESA}}.',
        description: 'Solicite sua reserva diretamente para as datas da sua viagem.',
        ctaLabel: 'Solicitar reserva',
      },
      footer: {
        tagline: '{{EMPRESA}} · Hotéis e Pousadas.',
        illustrativeContact: {
          locationLabel: 'Localização configurada na entrega do site',
          scheduleLabel: 'Reservas diretas',
          channelLabel: 'Atendimento via WhatsApp',
        },
      },
    },
  },
};

export default bundle;
