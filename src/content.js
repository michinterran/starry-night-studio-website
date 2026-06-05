export const LOCALES = {
  en: 'ENG',
  ko: 'KOR',
};

export const LINKS = {
  channel: 'https://www.youtube.com/@StarryNight_Studio',
  magicSrt: 'https://magicsrt.net/',
  stellara: 'https://stellara.kr/',
  findly: 'https://findly-hazel-mu.vercel.app/',
};

export const copy = {
  en: {
    nav: {
      brand: 'Starry Night Studio',
      shortBrand: 'Starry Night Studio',
      links: [
        ['Channel', '#channel'],
        ['MagicSRT', '#magicsrt'],
        ['Stellara', '#stellara'],
        ['Findly', '#findly'],
        ['Team', '#team'],
      ],
      contact: 'Contact',
    },
    hero: {
      matrix: ['STARRY', 'NIGHT', 'STUDIO'],
      headline: {
        lines: [
          {
            segments: [{ text: 'K-entertainment' }, { text: 'reviews', accent: true }],
            indent: false,
          },
          {
            segments: [{ text: 'for fans around the world.' }],
            indent: true,
          },
        ],
      },
      sub: [],
    },
    problem: {
      lines: [
        { text: 'Because good stories', indent: false },
        { segments: [{ text: 'are meant to be' }, { text: 'shared.', accent: true }], indent: false },
      ],
      body: [
        'Starry Night is a review channel covering music, films, OTT, and entertainment stories.',
        'We watch, listen to, and talk about K-entertainment\nwith the curiosity of fans.',
        'From rising artists to reactions after a show, from films to dramas, we help people understand the stories behind what they love.',
        'Starry Night Studio also builds services like MagicSRT, Stellara, and Findly to help those stories travel further.',
      ],
      story: [
        { text: 'Starry Night Studio reviews music, film, OTT, and entertainment stories with the curiosity of fans. ' },
        { text: 'We help more people understand what they love, ' },
        { text: 'then build services like MagicSRT, Stellara, and Findly ', tone: 'accent' },
        { text: 'so those stories can be translated, discovered, and shared by fans around the world.', tone: 'muted' },
      ],
    },
    servicesIntro: {
      eyebrow: 'Starry Night Services',
      title: "What We’re Building",
    },
    proof: {
      serviceName: 'Starry Night Channel',
      eyebrow: 'Starry Night YouTube Channel',
      decor: 'Channel',
      image: '/images/starry-night-channel.png',
      imageAlt: 'Starry Night YouTube channel page',
      displayTitle: 'A review channel for music, film and OTT.',
      lines: [
        { segments: [{ text: 'A' }, { text: 'review channel', accent: true }], indent: false },
        { text: 'for music, film', indent: true },
        { text: 'and OTT.', indent: false },
      ],
      body: [
        'Starry Night is a YouTube review channel for K-entertainment fans around the world.',
        'We talk about music, films, OTT releases, artists, reactions, and the moments fans keep thinking about after the story ends.',
        'The channel introduces K-entertainment with the curiosity of fans, so more people can understand why a song, scene, artist, or story matters.',
      ],
      details: ['Music, film, OTT and entertainment reviews', 'Fan-centered context and storytelling', 'YouTube channel by Starry Night Studio'],
      cta: 'Visit YouTube Channel',
      href: LINKS.channel,
    },
    products: {
      magic: {
        serviceName: 'MagicSRT',
        eyebrow: 'AI Subtitle Translation Service',
        decor: 'MagicSRT',
        image: '/images/magicsrt.png',
        imageAlt: 'MagicSRT service page',
        displayTitle: 'Subtitles that keep the story intact.',
        images: [
          { src: '/images/magicsrt.png', alt: 'MagicSRT welcome and translator preview' },
          { src: '/images/magicsrt-02-features.png', alt: 'MagicSRT core features' },
          { src: '/images/magicsrt-03-technology.png', alt: 'MagicSRT implementation technology' },
          { src: '/images/magicsrt-04-before-after.png', alt: 'MagicSRT before and after subtitle translation' },
          { src: '/images/magicsrt-05-studio-video.png', alt: 'MagicSRT Magic Studio video subtitle generation' },
          { src: '/images/magicsrt-06-srt-translator.png', alt: 'MagicSRT SRT sentence translator' },
        ],
        lines: [
          { segments: [{ text: 'Subtitles', accent: true }, { text: 'that keep' }], indent: false },
          { text: 'the story intact.', indent: true },
        ],
        body: [
          'MagicSRT is an AI subtitle and translation service created by Starry Night Studio.',
          'It helps creators translate subtitle files while keeping the timing in place, so the rhythm of the original video does not fall apart.',
          'The service is made for stories where context, nuance, and natural flow matter as much as the words themselves.',
        ],
        details: ['AI subtitle translation', 'Subtitle timing preserved', 'Built for nuance and natural flow'],
        cta: 'Visit MagicSRT',
        href: LINKS.magicSrt,
      },
      stellara: {
        serviceName: 'Stellara',
        eyebrow: 'Music Curation Service',
        decor: 'Stellara',
        image: '/images/stellara-05-home.png',
        imageAlt: 'Stellara music galaxy interface',
        displayTitle: 'A more beautiful way to discover music.',
        images: [
          { src: '/images/stellara-05-home.png', alt: 'Stellara music galaxy interface' },
          { src: '/images/stellara-06-orbit.png', alt: 'Stellara galaxy orbit scene' },
          { src: '/images/stellara-02-player.png', alt: 'Stellara music galaxy player' },
          { src: '/images/stellara-03-planet-studio.png', alt: 'Stellara planet studio creation screen' },
          { src: '/images/stellara-04-portal.png', alt: 'Stellara galaxy portal' },
          { src: '/images/stellara-01-settings.png', alt: 'Stellara space settings panel' },
        ],
        lines: [
          { text: 'A more beautiful', indent: false },
          { segments: [{ text: 'way to' }, { text: 'discover', accent: true }], indent: true },
          { text: 'music.', indent: false },
        ],
        body: [
          'Stellara is a music curation service that makes music feel less like a list and more like a place.',
          'YouTube and music links become planets, and the songs you collect begin to form a personal galaxy.',
          'It is a service for people who want to keep, revisit, and share music in a more emotional way.',
        ],
        details: ['Music curation', 'Personal galaxy experience', 'YouTube and music links as planets'],
        cta: 'Visit Stellara',
        href: LINKS.stellara,
      },
      findly: {
        serviceName: 'Findly',
        eyebrow: 'AI Search Data Service',
        decor: 'Findly',
        displayTitle: 'Official data for the age of AI answers.',
        image: '/images/findly-01-hero.png',
        imageAlt: 'Findly GEO engine optimization interface',
        images: [
          { src: '/images/findly-01-hero.png', alt: 'Findly GEO engine optimization interface' },
          { src: '/images/findly-02-try.png', alt: 'Findly website analysis input screen' },
          { src: '/images/findly-03-analysis.png', alt: 'Findly analysis complete report screen' },
          { src: '/images/findly-04-agents.png', alt: 'Findly AAO agents overview' },
          { src: '/images/findly-05-product.png', alt: 'Findly product system overview' },
          { src: '/images/findly-06-geo.png', alt: 'Findly why GEO explanation screen' },
        ],
        lines: [
          { segments: [{ text: 'Official data' }, { text: 'for AI', accent: true }], indent: false },
          { text: 'answers.', indent: true },
        ],
        body: [
          'Findly helps brands organize the information that AI search engines and answer systems need to understand them correctly.',
          'Instead of leaving important facts scattered across pages, Findly turns official business data into a clearer source layer.',
          'It is built for companies, places, services, and teams that want to be discovered, understood, and answered with confidence.',
        ],
        details: ['Official business data layer', 'AI search and answer readiness', 'Built for trustworthy discovery'],
        cta: 'Ask About Findly',
        href: LINKS.findly,
      },
    },
    team: {
      lines: [
        { text: 'People who understand content', indent: false },
        { segments: [{ text: 'and build with' }, { text: 'technology.', accent: true }], indent: true },
      ],
      body: 'Starry Night Studio is built by people with experience in content, global IP, AI services, and community. We turn what we learn from content into services like MagicSRT, Stellara, and Findly.',
      members: [
        {
          name: 'Song Youngil',
          en: 'DJ Song',
          role: 'Chief Strategist & IP Architect',
          bio: ['O2Jam - 90M+ global users', 'CES · Coca-Cola · SKT branded content', 'TIPS selected · 64-university Metaversity', '27 consecutive years of founding'],
        },
        {
          name: 'Kim Junho',
          en: 'Mirinnaeman',
          role: 'Chief Content Officer & Community Lead',
          bio: ['Ph.D, Convergent Media, SeoulTech', 'Associate Prof. - VR · Metaverse education', 'National community leader since 2013', 'KOCCA · SME Agency project lead'],
        },
      ],
      note: 'Starry Night Studio creates review content and builds its own global services from Seoul.',
    },
    contact: {
      lines: [
        { text: 'If there is something you would like', indent: false },
        { segments: [{ text: 'to' }, { text: 'talk', accent: true }, { text: 'about.' }], indent: true },
      ],
      body: 'For content collaborations, review ideas, MagicSRT, Stellara, or Findly inquiries, feel free to reach out. Good stories can begin with a simple conversation.',
      email: 's@i.co.kr',
      topics: ['Content Collaboration', 'Review Idea', 'MagicSRT', 'Stellara', 'Findly'],
      fields: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        namePlaceholder: 'Full name',
        emailPlaceholder: 'email@example.com',
        messagePlaceholder: 'Tell us what you would like to talk about.',
        submit: 'Send Email',
      },
    },
    footer: {
      tagline: 'K-Entertainment Review Studio',
    },
  },
  ko: {
    nav: {
      brand: 'Starry Night Studio',
      shortBrand: 'Starry Night Studio',
      links: [
        ['채널', '#channel'],
        ['MagicSRT', '#magicsrt'],
        ['Stellara', '#stellara'],
        ['Findly', '#findly'],
        ['팀', '#team'],
      ],
      contact: '문의',
    },
    hero: {
      matrix: ['STARRY', 'NIGHT', 'STUDIO'],
      headline: {
        lines: [
          {
            segments: [{ text: 'K-엔터테인먼트' }],
            indent: false,
          },
          {
            segments: [{ text: '리뷰를', accent: true }, { text: '세계의 팬들에게.' }],
            indent: true,
          },
        ],
      },
      sub: [],
    },
    problem: {
      lines: [
        { text: '좋아하는 이야기를', indent: false },
        { text: '더 많은 사람과', indent: true },
        { segments: [{ text: '나누고', accent: true }, { text: '싶어서.' }], indent: 'clamp(188px, 15vw, 244px)' },
      ],
      body: [
        'Starry Night은 음악, 영화, OTT, 엔터테인먼트 이슈를 다루는 리뷰 채널입니다.',
        '우리는 K-엔터테인먼트를 보고, 듣고, 이야기합니다.',
        '새롭게 주목받는 아티스트, 방송 이후의 반응, 영화와 드라마의 흐름을 팬들이 이해하기 쉽게 풀어냅니다.',
        'Starry Night Studio는 그 이야기를 더 잘 전하기 위해 MagicSRT, Stellara, Findly 같은 서비스를 함께 만들고 있습니다.',
      ],
      story: [
        { text: 'Starry Night Studio는 음악, 영화, OTT, 엔터테인먼트 이야기를 팬의 시선으로 리뷰합니다. ' },
        { text: '좋아하는 이야기를 더 많은 사람이 쉽게 이해하고 즐길 수 있도록 소개하고, ' },
        { text: 'MagicSRT, Stellara, Findly 같은 서비스를 직접 만들며 ', tone: 'accent' },
        { text: '그 이야기가 번역되고, 발견되고, 세계의 팬들과 나뉠 수 있게 돕습니다.', tone: 'muted' },
      ],
    },
    servicesIntro: {
      eyebrow: 'Starry Night Services',
      title: '우리가 만들고 있는 것들',
    },
    proof: {
      serviceName: 'Starry Night Channel',
      eyebrow: 'Starry Night YouTube Channel',
      decor: 'Channel',
      image: '/images/starry-night-channel.png',
      imageAlt: 'Starry Night 유튜브 채널 페이지',
      displayTitle: '음악, 영화, OTT를 팬의 시선으로 리뷰합니다.',
      lines: [
        { text: '음악, 영화, OTT를', indent: false },
        { segments: [{ text: '팬의 시선으로' }, { text: '리뷰합니다.', accent: true }], indent: true },
      ],
      body: [
        'Starry Night은 전 세계 K-엔터테인먼트 팬들을 위한 유튜브 리뷰 채널입니다.',
        '음악, 영화, OTT, 아티스트 이슈와 방송 이후의 반응까지 팬들이 궁금해하는 이야기를 다룹니다.',
        '좋아하는 콘텐츠를 더 쉽게 이해하고 더 오래 이야기할 수 있도록, 팬의 시선으로 장면과 흐름을 풀어냅니다.',
      ],
      details: ['음악, 영화, OTT, 엔터테인먼트 리뷰', '팬의 시선으로 풀어내는 이야기', 'Starry Night Studio의 유튜브 채널'],
      cta: '유튜브 채널 보기',
      href: LINKS.channel,
    },
    products: {
      magic: {
        serviceName: 'MagicSRT',
        eyebrow: 'AI 자막 번역 서비스',
        decor: 'MagicSRT',
        image: '/images/magicsrt.png',
        imageAlt: 'MagicSRT 서비스 페이지',
        displayTitle: '자막이 자연스러워지면, 이야기도 더 잘 전해집니다.',
        images: [
          { src: '/images/magicsrt.png', alt: 'MagicSRT 환영 화면과 번역 미리보기' },
          { src: '/images/magicsrt-02-features.png', alt: 'MagicSRT 핵심 기능' },
          { src: '/images/magicsrt-03-technology.png', alt: 'MagicSRT 구현 기술' },
          { src: '/images/magicsrt-04-before-after.png', alt: 'MagicSRT 자막 번역 전후 비교' },
          { src: '/images/magicsrt-05-studio-video.png', alt: 'MagicSRT Magic Studio 동영상 자막 생성' },
          { src: '/images/magicsrt-06-srt-translator.png', alt: 'MagicSRT SRT 문장 번역기' },
        ],
        lines: [
          { segments: [{ text: '자막', accent: true }, { text: '이 자연스러워지면,' }], indent: false },
          { text: '이야기도', indent: true },
          { text: '더 잘 전해집니다.', indent: false },
        ],
        body: [
          'MagicSRT는 Starry Night Studio가 직접 만든 AI 자막·번역 서비스입니다.',
          '영상의 자막 시간을 유지한 채 번역을 도와, 원본 영상의 리듬과 흐름이 무너지지 않도록 합니다.',
          '단어만 옮기는 번역이 아니라 문맥, 뉘앙스, 자연스러운 흐름까지 함께 살리는 것을 목표로 합니다.',
        ],
        details: ['AI 자막·번역', '자막 타이밍 유지', '문맥과 뉘앙스를 살린 번역'],
        cta: 'MagicSRT 보기',
        href: LINKS.magicSrt,
      },
      stellara: {
        serviceName: 'Stellara',
        eyebrow: '음악 큐레이션 서비스',
        decor: 'Stellara',
        image: '/images/stellara-05-home.png',
        imageAlt: 'Stellara 음악 갤럭시 인터페이스',
        displayTitle: '음악을 발견하는 조금 더 아름다운 방법.',
        images: [
          { src: '/images/stellara-05-home.png', alt: 'Stellara 음악 갤럭시 인터페이스' },
          { src: '/images/stellara-06-orbit.png', alt: 'Stellara 갤럭시 오비트 장면' },
          { src: '/images/stellara-02-player.png', alt: 'Stellara 음악 갤럭시 플레이어' },
          { src: '/images/stellara-03-planet-studio.png', alt: 'Stellara 행성 생성 화면' },
          { src: '/images/stellara-04-portal.png', alt: 'Stellara 갤럭시 포털' },
          { src: '/images/stellara-01-settings.png', alt: 'Stellara 우주 설정 패널' },
        ],
        lines: [
          { segments: [{ text: '음악을' }, { text: '발견', accent: true }, { text: '하는' }], indent: false },
          { text: '조금 더 아름다운 방법.', indent: true },
        ],
        body: [
          'Stellara는 음악을 목록이 아니라 하나의 공간처럼 느끼게 하는 음악 큐레이션 서비스입니다.',
          '유튜브와 음악 링크가 행성이 되고, 내가 모은 음악들이 나만의 갤럭시를 만들어갑니다.',
          '좋아하는 음악을 더 감성적으로 저장하고, 다시 듣고, 누군가와 나누고 싶은 사람들을 위한 서비스입니다.',
        ],
        details: ['음악 큐레이션', '개인 갤럭시 경험', '유튜브와 음악 링크를 행성으로 저장'],
        cta: 'Stellara 보기',
        href: LINKS.stellara,
      },
      findly: {
        serviceName: 'Findly',
        eyebrow: 'AI 검색 데이터 서비스',
        decor: 'Findly',
        displayTitle: 'AI가 정확히 이해할 수 있는 공식 데이터.',
        image: '/images/findly-01-hero.png',
        imageAlt: 'Findly GEO 엔진 최적화 인터페이스',
        images: [
          { src: '/images/findly-01-hero.png', alt: 'Findly GEO 엔진 최적화 인터페이스' },
          { src: '/images/findly-02-try.png', alt: 'Findly 웹사이트 분석 입력 화면' },
          { src: '/images/findly-03-analysis.png', alt: 'Findly 분석 완료 리포트 화면' },
          { src: '/images/findly-04-agents.png', alt: 'Findly AAO 에이전트 소개' },
          { src: '/images/findly-05-product.png', alt: 'Findly 제품 시스템 소개' },
          { src: '/images/findly-06-geo.png', alt: 'Findly GEO 설명 화면' },
        ],
        lines: [
          { segments: [{ text: 'AI가 이해하는' }, { text: '공식 데이터.', accent: true }], indent: false },
        ],
        body: [
          'Findly는 브랜드와 서비스의 중요한 정보를 AI 검색과 답변 시스템이 더 정확하게 이해할 수 있도록 정리하는 서비스입니다.',
          '흩어진 웹페이지와 설명을 그대로 두는 대신, 공식 비즈니스 데이터를 신뢰할 수 있는 레이어로 만듭니다.',
          '기업, 공간, 서비스, 팀이 AI 시대에도 제대로 발견되고 설명될 수 있도록 돕습니다.',
        ],
        details: ['공식 비즈니스 데이터 레이어', 'AI 검색과 답변 대응', '신뢰할 수 있는 발견 경험'],
        cta: 'Findly 문의하기',
        href: LINKS.findly,
      },
    },
    team: {
      lines: [
        { segments: [{ text: '콘텐츠를 알고,' }, { text: '기술로', accent: true }], indent: false },
        { text: '만들어가는 사람들.', indent: true },
      ],
      body: 'Starry Night Studio는 콘텐츠 제작, 글로벌 IP, AI 서비스, 커뮤니티 경험을 가진 사람들이 함께 만들고 있습니다. 콘텐츠에서 발견한 가능성을 MagicSRT, Stellara, Findly 같은 서비스로 이어갑니다.',
      members: [
        {
          name: '송영일',
          en: 'DJ Song',
          role: 'Chief Strategist & IP Architect',
          bio: ['O2Jam - 글로벌 사용자 9천만+ IP 구축', 'CES · 코카콜라 · SKT 브랜디드 콘텐츠', 'TIPS 선정 · 64개 대학 Metaversity', '27년 연속 창업'],
        },
        {
          name: '김준호',
          en: '미리내맨',
          role: 'Chief Content Officer & Community Lead',
          bio: ['서울과기대 융합미디어콘텐츠정책 공학박사', '동서울대 부교수 - VR · 메타버스 교육', '2013년부터 전국 커뮤니티 리드', '콘텐츠진흥원 · 중기부 프로젝트 수행'],
        },
      ],
      note: 'Starry Night Studio는 서울에서 리뷰 콘텐츠와 글로벌 서비스를 함께 만들고 있습니다.',
    },
    contact: {
      lines: [
        { segments: [{ text: '함께' }, { text: '이야기하고', accent: true }, { text: '싶은 일이' }], indent: false },
        { text: '있다면.', indent: true },
      ],
      body: '콘텐츠 협업, 리뷰 제안, MagicSRT, Stellara, Findly 문의까지 편하게 연락 주세요. 좋은 이야기는 언제든 함께 시작할 수 있습니다.',
      email: 's@i.co.kr',
      topics: ['콘텐츠 협업', '리뷰 제안', 'MagicSRT', 'Stellara', 'Findly'],
      fields: {
        name: '이름',
        email: '이메일',
        message: '메시지',
        namePlaceholder: '성함',
        emailPlaceholder: 'email@example.com',
        messagePlaceholder: '함께 이야기하고 싶은 내용을 알려주세요.',
        submit: '메일 보내기',
      },
    },
    footer: {
      tagline: 'K-엔터테인먼트 리뷰 스튜디오',
    },
  },
};
