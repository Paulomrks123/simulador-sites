import { CategoryBundle } from '../../types/simulator';

import NAIL_PHOTO_ASSET from '../../assets/images/nail_designer_manicure_1797190933957.jpg.asset.json';
const NAIL_PHOTO = NAIL_PHOTO_ASSET.url;
const NAIL_PHOTO_DETAIL_2 = 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1600&q=85';

const bundle: CategoryBundle = {
  id: 'nail-designer',
  name: 'Nail designer',
  segmentTag: 'Beleza, Alongamento e Nail Art',
  models: {
    moderno: {
      id: 'moderno',
      modelNumber: '01',
      styleLabel: 'Moderno',
      shortDescription:
        'Paleta nude, rosé suave e grafite com fotografia macro real e galeria de unhas de alto impacto visual.',
      highlights: ['Fotografia macro editorial real', 'Serviços de alongamento e esmaltação', 'Galeria de acabamentos em destaque'],
      palette: {
        pageBg: '#FDF9F7',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#F7ECE8',
        textPrimary: '#241B19',
        textSecondary: '#54423E',
        textMuted: '#87726D',
        accentBg: '#9E5B56',
        accentText: '#8C4B46',
        accentBorder: '#E7CFC9',
        accentSoftBg: '#F6E7E4',
        borderSubtle: '#EFE3DF',
        heroBg: '#F9F0ED',
        heroText: '#241B19',
        heroSubtext: '#5B4743',
        footerBg: '#1F1817',
        footerText: '#F8EFEA',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'photo',
        src: NAIL_PHOTO,
        alt: 'Unhas amendoadas em nude perolado da {{EMPRESA}}',
        caption: 'Alongamento & Nail Art',
        accentHex: '#9E5B56',
        secondaryHex: '#E8C5BE',
        surfaceHex: '#F9F0ED',
        tone: 'light',
      },
      hero: {
        kicker: '{{EMPRESA}} · Nail Design & Cuidados',
        headline: 'Unhas esculpidas com naturalidade, resistência e acabamento impecável.',
        subheadline:
          'No {{EMPRESA}}, cada atendimento une técnica cuidadosa de alongamento, esmaltação em gel e nail art personalizada para valorizar suas mãos.',
        primaryCta: 'Agendar horário',
        secondaryCta: 'Ver galeria de trabalhos',
        visual: {
          kind: 'photo',
          src: NAIL_PHOTO,
          alt: 'Mãos com unhas amendoadas em nude e pérolas delicadas da {{EMPRESA}}',
          caption: 'Acabamento Natural · {{EMPRESA}}',
          accentHex: '#9E5B56',
          secondaryHex: '#E5C6BE',
          surfaceHex: '#F9F0ED',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'O Estúdio',
        headline: 'Técnica apurada para unhas leves, simétricas e duráveis.',
        paragraphs: [
          'No {{EMPRESA}}, cada procedimento começa pela avaliação da saúde da lâmina natural, preparação delicada das cutículas e escolha do formato ideal para suas mãos.',
          'Trabalhamos com materiais esterilizados, produtos de alta aderência e orientações claras de manutenção para manter o brilho e a estrutura intactos.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: fotos reais do portfólio, tabela de serviços e localização do {{EMPRESA}} serão incluídos na entrega final.',
        visual: {
          kind: 'nail-sculpt',
          alt: 'Formatos e curvatura de alongamento de unhas',
          caption: 'Simetria e Curvatura Natural',
          accentHex: '#9E5B56',
          secondaryHex: '#D8B4AB',
          surfaceHex: '#FDF4F2',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Procedimentos e cuidados',
        subtitle: 'Serviços especializados realizados no {{EMPRESA}}.',
        items: [
          {
            id: 'alongamento',
            name: 'Alongamento em Gel e Fibra',
            description:
              'Estrutura resistente e fininha com formatos amendoado, bailarina, stiletto ou quadrado natural.',
            highlight: 'Acabamento natural',
            ctaLabel: 'Agendar aplicação',
          },
          {
            id: 'esmaltacao',
            name: 'Esmaltação em Gel e Blindagem',
            description:
              'Brilho prolongado e proteção para unhas naturais com cartela sofisticada de nudes, rosés e clássicos.',
            highlight: 'Alta durabilidade',
            ctaLabel: 'Reservar horário',
          },
          {
            id: 'nail-art',
            name: 'Nail Art Autoral e Francesinha',
            description:
              'Traços finos, perolados, aplicações delicadas, baby boomer e designs sob medida para cada ocasião.',
            highlight: 'Design exclusivo',
            ctaLabel: 'Escolher estilo',
          },
          {
            id: 'manutencao',
            name: 'Manutenção e Remoção Segura',
            description:
              'Nivelamento periódico da estrutura e remoção cuidadosa preservando a saúde da unha natural.',
            highlight: 'Cuidado contínuo',
            ctaLabel: 'Agendar manutenção',
          },
        ],
      },
      differentialsSection: {
        title: 'Cuidados do {{EMPRESA}}',
        subtitle: 'Beleza aliada à higiene e preservação da unha natural.',
        items: [
          {
            id: 'nd1',
            title: 'Esterilização em autoclave',
            description: 'Instrumentais higienizados individualmente para segurança em todos os atendimentos.',
          },
          {
            id: 'nd2',
            title: 'Arquitetura leve',
            description: 'Estrutura fina na ponta e ponto de tensão equilibrado para conforto no dia a dia.',
          },
          {
            id: 'nd3',
            title: 'Cartela atualizada',
            description: 'Tons nude, rosés translúcidos, clássicos atemporais e acabamentos perolados.',
          },
          {
            id: 'nd4',
            title: 'Orientações de cuidado',
            description: 'Recomendações práticas de hidratação e prazo ideal para manutenção.',
          },
        ],
      },
      gallerySection: {
        title: 'Galeria de trabalhos',
        subtitle: 'Mostra de acabamentos, tons e formatos do {{EMPRESA}}.',
        items: [
          {
            id: 'ngg1',
            title: 'Almond nude & detalhes pérola',
            subtitle: 'Transparência suave e aplicação minimalista',
            visual: {
              kind: 'photo',
              src: NAIL_PHOTO,
              alt: 'Unhas amendoadas com acabamento nude e pérolas',
              accentHex: '#9E5B56',
              secondaryHex: '#E5C6BE',
              surfaceHex: '#F9F0ED',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'ngg2',
            title: 'Paleta nude e rosé',
            subtitle: 'Variações de subtom para diferentes tons de pele',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1600&q=85',
              alt: 'Paleta editorial de esmaltes nude e rosé',
              accentHex: '#9E5B56',
              secondaryHex: '#E2C4BA',
              surfaceHex: '#FAF2EF',
              tone: 'light',
              variant: 2,
            },
          },
          {
            id: 'ngg3',
            title: 'Curvatura e simetria',
            subtitle: 'Construção precisa em gel com aspecto natural',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1600&q=85',
              alt: 'Ilustração de formatos e curvatura de unhas',
              accentHex: '#8C4B46',
              secondaryHex: '#D9B8AF',
              surfaceHex: '#F7ECE8',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'ngg4',
            title: 'Manicure editorial',
            subtitle: 'Cuticulagem delicada e hidratação finalizadora',
            visual: {
              kind: 'photo',
              src: NAIL_PHOTO_DETAIL_2,
              alt: 'Detalhe de mãos hidratadas sobre pedra natural',
              accentHex: '#9E5B56',
              secondaryHex: '#D8C2B8',
              surfaceHex: '#F9F0ED',
              tone: 'light',
              objectPosition: 'right center',
            },
          },
        ],
      },
      processSection: {
        title: 'Como funciona o atendimento',
        subtitle: 'Agendamento simples para cuidar das suas mãos.',
        steps: [
          {
            stepNumber: '01',
            title: 'Escolha o procedimento',
            description: 'Defina se deseja aplicação de alongamento, esmaltação em gel, blindagem ou manutenção.',
          },
          {
            stepNumber: '02',
            title: 'Reserve o horário',
            description: 'Consulte a agenda semanal e confirme o melhor dia para você.',
          },
          {
            stepNumber: '03',
            title: 'Personalização no estúdio',
            description: 'Definimos formato, comprimento e tom de acordo com seu estilo.',
          },
          {
            stepNumber: '04',
            title: 'Manutenção programada',
            description: 'Orientação sobre o retorno ideal para preservar beleza e saúde das unhas.',
          },
        ],
      },
      faqSection: {
        title: 'Dúvidas frequentes',
        items: [
          {
            question: 'O alongamento enfraquece a unha natural no {{EMPRESA}}?',
            answer:
              'Quando aplicado com preparação gentil e removido corretamente por profissional, a lâmina natural permanece preservada.',
          },
          {
            question: 'De quanto em quanto tempo devo fazer a manutenção?',
            answer:
              'O intervalo costuma variar conforme o crescimento natural de cada cliente e é orientado ao final do atendimento.',
          },
          {
            question: 'Posso enviar uma foto de inspiração antes do meu horário?',
            answer:
              'Sim! Enviar referências de formato e nail art antecipadamente ajuda a planejar o tempo ideal da sua sessão.',
          },
        ],
      },
      closingSection: {
        headline: 'Garanta seu horário no {{EMPRESA}}.',
        description: 'Entre em contato para consultar a agenda da semana e escolher seu próximo visual.',
        ctaLabel: 'Agendar horário',
      },
      footer: {
        tagline: '{{EMPRESA}} · Nail Design, Alongamento e Esmaltação.',
        illustrativeContact: {
          locationLabel: 'Estúdio configurado com endereço oficial na entrega',
          scheduleLabel: 'Atendimento com hora marcada',
          channelLabel: 'Agendamento direto pelo WhatsApp',
        },
      },
    },
    premium: {
      id: 'premium',
      modelNumber: '02',
      styleLabel: 'Premium',
      isFeatured: true,
      shortDescription:
        'Luxo editorial em preto-aveludado, champagne-rosé e nude travertino, destacando o estúdio como um atelier de beleza.',
      highlights: ['Contraste preto e champagne-rosé', 'Galeria editorial de alto impacto', 'Experiência de atelier exclusivo'],
      palette: {
        pageBg: '#FAF6F3',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#191414',
        textPrimary: '#1C1514',
        textSecondary: '#4B3C3A',
        textMuted: '#7D6B68',
        accentBg: '#1F1716',
        accentText: '#7D423E',
        accentBorder: '#DFC7C1',
        accentSoftBg: '#F4E8E5',
        borderSubtle: '#EAE0DC',
        heroBg: '#151010',
        heroText: '#FAF5F2',
        heroSubtext: '#DACAC6',
        footerBg: '#100C0C',
        footerText: '#EFE7E3',
        isDarkHero: true,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'nail-palette',
        alt: 'Visual editorial de luxo para {{EMPRESA}}',
        caption: 'Atelier Nail Design',
        accentHex: '#E2B4A8',
        secondaryHex: '#261C1B',
        surfaceHex: '#151010',
        tone: 'dark',
        variant: 2,
      },
      hero: {
        kicker: '{{EMPRESA}} · Atelier de Nail Design',
        headline: 'Beleza em detalhes delicados, precisão e acabamento de joia.',
        subheadline:
          'No {{EMPRESA}}, cada mão recebe atenção artesanal: alongamentos ultraleves, esmaltação em gel impecável e nail art exclusiva.',
        primaryCta: 'Reservar horário',
        secondaryCta: 'Explorar portfólio',
        visual: {
          kind: 'photo',
          src: NAIL_PHOTO,
          alt: 'Editorial de nail design com unhas nude e pérolas do {{EMPRESA}}',
          caption: 'Coleção Atelier · {{EMPRESA}}',
          accentHex: '#E2B4A8',
          secondaryHex: '#1F1716',
          surfaceHex: '#151010',
          tone: 'dark',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'O Atelier',
        headline: 'Cuidado estético pensado como um momento seu de pausa.',
        paragraphs: [
          'O {{EMPRESA}} une estética contemporânea e técnica minuciosa para entregar unhas com caimento natural, curvatura proporcional e brilho duradouro.',
          'Cada atendimento acontece em ambiente reservado, confortável e higienizado com rigor.',
        ],
        illustrativeNote:
          'Conteúdo demonstrativo: galeria autoral real e dados de atendimento serão personalizados na versão final do {{EMPRESA}}.',
        visual: {
          kind: 'nail-palette',
          alt: 'Curadoria de cores nude e rosé',
          caption: 'Curadoria de Tons e Formatos',
          accentHex: '#7D423E',
          secondaryHex: '#DFC4BC',
          surfaceHex: '#F7EFEA',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Menu de procedimentos',
        subtitle: 'Técnicas refinadas executadas no {{EMPRESA}}.',
        items: [
          {
            id: 'np1',
            name: 'Alongamento Esculpido Sob Medida',
            description:
              'Construção personalizada respeitando o leito ungueal para leveza, naturalidade e resistência.',
            highlight: 'Assinatura do atelier',
            ctaLabel: 'Reservar horário',
          },
          {
            id: 'np2',
            name: 'Blindagem e Esmaltação em Gel',
            description:
              'Reforço discreto da unha natural combinado a cores atemporais e acabamento espelhado.',
            highlight: 'Brilho contínuo',
            ctaLabel: 'Agendar sessão',
          },
          {
            id: 'np3',
            name: 'Nail Art Minimalista & Joias',
            description:
              'Francesinhas finas, efeitos madrepérola, cromados sutis e detalhes desenhados à mão.',
            highlight: 'Acabamento autoral',
            ctaLabel: 'Consultar estilos',
          },
          {
            id: 'np4',
            name: 'Spa das Mãos e Manutenção',
            description:
              'Renovação periódica da estrutura, hidratação intensa e cuidados com cutículas.',
            highlight: 'Bem-estar',
            ctaLabel: 'Agendar manutenção',
          },
        ],
      },
      differentialsSection: {
        title: 'Diferenciais {{EMPRESA}}',
        subtitle: 'Padronização de higiene e olhar estético.',
        items: [
          {
            id: 'ndp1',
            title: 'Acabamento sem degrau',
            description: 'Área da cutícula limpa e polida para crescimento discreto.',
          },
          {
            id: 'ndp2',
            title: 'Produtos selecionados',
            description: 'Géis e preparadores de alta qualidade para conforto e aderência.',
          },
          {
            id: 'ndp3',
            title: 'Biossegurança completa',
            description: 'Materiais esterilizados e itens descartáveis individuais.',
          },
          {
            id: 'ndp4',
            title: 'Consultoria de formato',
            description: 'Indicação do desenho de ponta que mais harmoniza com seus dedos.',
          },
        ],
      },
      gallerySection: {
        title: 'Galeria editorial',
        subtitle: 'Inspirações e acabamentos do {{EMPRESA}}.',
        items: [
          {
            id: 'npg1',
            title: 'Nude perolado',
            subtitle: 'Formato almond com aplicação delicada de mini pérolas',
            visual: {
              kind: 'photo',
              src: NAIL_PHOTO,
              alt: 'Unhas amendoadas com pérolas em pedra travertino',
              accentHex: '#E2B4A8',
              secondaryHex: '#191414',
              surfaceHex: '#151010',
              tone: 'dark',
              objectPosition: 'center',
            },
          },
          {
            id: 'npg2',
            title: 'Paleta signature',
            subtitle: 'Nudes quentes, rosés leitosos e tons champagne',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1600&q=85',
              alt: 'Paleta signature em rosé e champagne',
              accentHex: '#E2B4A8',
              secondaryHex: '#261C1B',
              surfaceHex: '#191414',
              tone: 'dark',
              variant: 2,
            },
          },
          {
            id: 'npg3',
            title: 'Arquitetura da lâmina',
            subtitle: 'Formatos equilibrados para beleza e durabilidade',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1600&q=85',
              alt: 'Estudo de formatos de unhas',
              accentHex: '#7D423E',
              secondaryHex: '#DFC4BC',
              surfaceHex: '#F7EFEA',
              tone: 'light',
              variant: 3,
            },
          },
          {
            id: 'npg4',
            title: 'Detalhes em luz suave',
            subtitle: 'Brilho natural e acabamento polido',
            visual: {
              kind: 'photo',
              src: NAIL_PHOTO,
              alt: 'Mãos cuidadas com esmaltação clara',
              accentHex: '#E2B4A8',
              secondaryHex: '#332624',
              surfaceHex: '#151010',
              tone: 'dark',
              objectPosition: 'left center',
            },
          },
        ],
      },
      processSection: {
        title: 'Experiência de atendimento',
        subtitle: 'Da reserva ao cuidado pós-atendimento.',
        steps: [
          {
            stepNumber: '01',
            title: 'Reserva de horário',
            description: 'Escolha o procedimento e verifique a agenda disponível.',
          },
          {
            stepNumber: '02',
            title: 'Diagnóstico da unha',
            description: 'Avaliação da lâmina para definir a técnica mais indicada.',
          },
          {
            stepNumber: '03',
            title: 'Execução artesanal',
            description: 'Preparação, construção e finalização personalizada.',
          },
          {
            stepNumber: '04',
            title: 'Cuidados e retorno',
            description: 'Dicas de preservação e agendamento da manutenção.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Quanto tempo leva uma aplicação de alongamento?',
            answer:
              'A duração varia conforme a técnica e o nível de nail art escolhido, sendo informada no agendamento.',
          },
          {
            question: 'Atendem quem não quer alongar, apenas cuidar da unha natural?',
            answer:
              'Sim, a esmaltação em gel e a blindagem são ideais para fortalecer e embelezar as unhas naturais.',
          },
          {
            question: 'Como garantir meu horário para datas comemorativas?',
            answer:
              'Recomendamos solicitar o agendamento com antecedência pelo botão de contato.',
          },
        ],
      },
      closingSection: {
        headline: 'Reserve seu momento no {{EMPRESA}}.',
        description: 'Consulte horários disponíveis e escolha o seu próximo acabamento.',
        ctaLabel: 'Agendar horário',
      },
      footer: {
        tagline: '{{EMPRESA}} · Atelier de Nail Design & Cuidados.',
        illustrativeContact: {
          locationLabel: 'Atelier privativo · Localização configurada na publicação',
          scheduleLabel: 'Atendimento exclusivo com hora marcada',
          channelLabel: 'Reservas diretas via WhatsApp',
        },
      },
    },
    minimalista: {
      id: 'minimalista',
      modelNumber: '03',
      styleLabel: 'Minimalista',
      shortDescription:
        'Nude-marfim, rosa-pó e preto fino em composição limpa e feminina, destacando fotos e agenda sem excessos.',
      highlights: ['Clean beauty em nude e preto', 'Menu objetivo de procedimentos', 'Galeria limpa de formatos'],
      palette: {
        pageBg: '#FDFBF9',
        surfaceBg: '#FFFFFF',
        surfaceAltBg: '#F6EFEA',
        textPrimary: '#1A1615',
        textSecondary: '#4E4441',
        textMuted: '#7F7370',
        accentBg: '#1A1615',
        accentText: '#1A1615',
        accentBorder: '#E4D8D2',
        accentSoftBg: '#F4EAE5',
        borderSubtle: '#ECE3DE',
        heroBg: '#FDFBF9',
        heroText: '#1A1615',
        heroSubtext: '#574C49',
        footerBg: '#F6EFEA',
        footerText: '#1A1615',
        isDarkHero: false,
        isDarkPage: false,
      },
      previewVisual: {
        kind: 'nail-sculpt',
        alt: 'Visual minimalista de nail designer para {{EMPRESA}}',
        caption: 'Nude & Clean Nails',
        accentHex: '#1A1615',
        secondaryHex: '#E0C3B8',
        surfaceHex: '#F6EFEA',
        tone: 'light',
        variant: 3,
      },
      hero: {
        kicker: '{{EMPRESA}}',
        headline: 'Unhas naturais, elegantes e cuidadas nos mínimos detalhes.',
        subheadline:
          'Alongamento, esmaltação em gel, nail art delicada e manutenção no {{EMPRESA}}.',
        primaryCta: 'Agendar horário',
        visual: {
          kind: 'photo',
          src: NAIL_PHOTO,
          alt: 'Unhas amendoadas minimalistas em nude da {{EMPRESA}}',
          caption: 'Clean Beauty · {{EMPRESA}}',
          accentHex: '#1A1615',
          secondaryHex: '#DFC2B7',
          surfaceHex: '#F6EFEA',
          tone: 'light',
          objectPosition: 'center',
        },
      },
      about: {
        sectionTitle: 'Sobre',
        headline: 'Menos excesso, mais delicadeza nas suas mãos.',
        paragraphs: [
          'O {{EMPRESA}} valoriza acabamentos leves, cores sofisticadas e cuidado técnico que respeita a saúde das unhas.',
        ],
        illustrativeNote:
          'Texto demonstrativo: tabela completa e localização real serão inseridas na publicação oficial do {{EMPRESA}}.',
        visual: {
          kind: 'nail-palette',
          alt: 'Cartela minimalista de tons nude',
          caption: 'Tons Essenciais',
          accentHex: '#1A1615',
          secondaryHex: '#DFC2B7',
          surfaceHex: '#F6EFEA',
          tone: 'light',
          variant: 1,
        },
      },
      servicesSection: {
        title: 'Serviços',
        subtitle: 'Procedimentos do {{EMPRESA}}.',
        items: [
          {
            id: 'nm1',
            name: 'Alongamento Natural',
            description: 'Formato e comprimento equilibrados com leveza.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'nm2',
            name: 'Esmaltação em Gel',
            description: 'Cor uniforme, secagem imediata e brilho duradouro.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'nm3',
            name: 'Nail Art Delicada',
            description: 'Francesinha fina, pontos de luz e detalhes sutis.',
            ctaLabel: 'Agendar',
          },
          {
            id: 'nm4',
            name: 'Manutenção e Cuidados',
            description: 'Ajuste periódico e remoção segura.',
            ctaLabel: 'Agendar',
          },
        ],
      },
      differentialsSection: {
        title: 'Por que escolher',
        subtitle: 'Qualidade em cada sessão.',
        items: [
          {
            id: 'ndm1',
            title: 'Higiene rigorosa',
            description: 'Materiais esterilizados para cada cliente.',
          },
          {
            id: 'ndm2',
            title: 'Acabamento fino',
            description: 'Unhas confortáveis sem aspecto grosso.',
          },
          {
            id: 'ndm3',
            title: 'Cores atemporais',
            description: 'Seleção curada de nudes, rosés e clássicos.',
          },
          {
            id: 'ndm4',
            title: 'Atendimento pontual',
            description: 'Horários organizados com tranquilidade.',
          },
        ],
      },
      gallerySection: {
        title: 'Portfólio',
        subtitle: 'Exemplos visuais do estilo {{EMPRESA}}.',
        items: [
          {
            id: 'nmg1',
            title: 'Nude clássico',
            subtitle: 'Brilho translúcido e formato amendoado',
            visual: {
              kind: 'photo',
              src: NAIL_PHOTO,
              alt: 'Unhas nude amendoadas minimalistas',
              accentHex: '#1A1615',
              secondaryHex: '#DFC2B7',
              surfaceHex: '#F6EFEA',
              tone: 'light',
              objectPosition: 'center',
            },
          },
          {
            id: 'nmg2',
            title: 'Formatos e proporções',
            subtitle: 'Escolha sob medida para suas mãos',
            visual: {
              kind: 'photo',\n              src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1600&q=85',
              alt: 'Desenho minimalista de unhas',
              accentHex: '#1A1615',
              secondaryHex: '#D8B7AC',
              surfaceHex: '#FDFBF9',
              tone: 'light',
              variant: 2,
            },
          },
        ],
      },
      processSection: {
        title: 'Agendamento',
        subtitle: 'Três passos simples.',
        steps: [
          {
            stepNumber: '01',
            title: 'Escolha o serviço',
            description: 'Selecione alongamento, esmaltação ou manutenção.',
          },
          {
            stepNumber: '02',
            title: 'Confirme a data',
            description: 'Veja horários livres na agenda da semana.',
          },
          {
            stepNumber: '03',
            title: 'Aproveite o cuidado',
            description: 'Atendimento reservado no {{EMPRESA}}.',
          },
        ],
      },
      faqSection: {
        title: 'Perguntas frequentes',
        items: [
          {
            question: 'Como agendar no {{EMPRESA}}?',
            answer: 'Clique em Agendar horário para consultar vagas disponíveis.',
          },
          {
            question: 'Fazem remoção de alongamento de outro local?',
            answer: 'Sim, realizamos remoção cuidadosa mediante agendamento.',
          },
          {
            question: 'Quais formatos estão disponíveis?',
            answer: 'Trabalhamos com quadrado, amendoado, oval, bailarina e outros conforme sua preferência.',
          },
        ],
      },
      closingSection: {
        headline: 'Agende seu horário no {{EMPRESA}}.',
        description: 'Reserve sua sessão de nail design.',
        ctaLabel: 'Solicitar horário',
      },
      footer: {
        tagline: '{{EMPRESA}} · Nail Designer.',
        illustrativeContact: {
          locationLabel: 'Endereço ilustrativo para demonstração',
          scheduleLabel: 'Hora marcada',
          channelLabel: 'Agendamento via WhatsApp',
        },
      },
    },
  },
};

export default bundle;
