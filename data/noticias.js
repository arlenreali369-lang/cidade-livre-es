/**
 * Base editorial do portal Cidade Livre ES.
 * Edite este arquivo para adicionar, atualizar ou arquivar reportagens
 * e dados eleitorais sem precisar mexer no HTML ou na lógica da página.
 */

window.PORTAL_CONFIG = {
  brand: "Cidade Livre",
  brandSuffix: "ES",
  editionDate: "31 de dezembro de 2026",
  editionLabel: "Edição Norte do Espírito Santo",
  tagline:
    "Cobertura independente e curadoria factual sobre poder público, obras, disputas territoriais e eleições no Norte capixaba.",
  instagramHandle: "@cidade_livre_es",
  instagramUrl:
    "https://www.instagram.com/cidade_livre_es?bqrl=bnUwbjJlcnlqdWps&utm_source=qr",
  leadArticleId: "complexo-saude-norte",
  sidebarPickIds: [
    "es-010-meleiras-barreiras",
    "acordo-suzano-quilombolas",
    "mpes-selo-ouro-seguranca",
    "montanha-covid-eventos",
  ],
};

window.CATEGORIES = [
  "Todas",
  "Infraestrutura",
  "Política & Eleições",
  "Território & Justiça",
  "Saúde & Segurança",
];

window.COVERED_CITIES = [
  "São Mateus",
  "Conceição da Barra",
  "Linhares",
  "Montanha",
  "Pedro Canário",
  "Pinheiros",
  "Ponto Belo",
  "Nova Venécia",
  "Aracruz",
];

window.KPI_STRIP = [
  {
    value: "R$ 367,9 mi",
    label: "Investimento no Complexo de Saúde Norte (São Mateus · Governo ES)",
  },
  {
    value: "15,3 km",
    label: "Pavimentação entregue na ES-010 entre Conceição da Barra e São Mateus",
  },
  {
    value: "6,1 mil ha",
    label: "Área prevista em acordo judicial com 29 comunidades quilombolas",
  },
  {
    value: "3 municípios",
    label: "Ponto Belo, Aracruz e Linhares receberam Selo Ouro do MPES em segurança",
  },
];

window.ARTICLES = [
  {
    id: "complexo-saude-norte",
    title:
      "Governo do ES inaugura edificação do Complexo de Saúde Norte e libera tráfego na Ponte de Mariricu",
    category: "Infraestrutura",
    secondaryCategory: "Saúde & Segurança",
    city: "São Mateus",
    cities: ["São Mateus"],
    date: "30 dez 2026",
    sortDate: "2026-12-30T11:03",
    source: "Governo do ES",
    url: "https://www.es.gov.br/governo-do-estado-inaugura-edificacao-do-complexo-de-saude-norte-e-libera-trafego-na-ponte-de-mariricu",
    image: "assets/norte_es_hero.jpg",
    imageCaption:
      "Imagem ilustrativa — complexo hospitalar regional e ponte rodoviária no litoral norte.",
    summary:
      "Com investimento de R$ 367,9 milhões, a estrutura em São Mateus foi projetada para atender cerca de 700 mil pessoas. Próximo passo é contratar a Organização Social gestora.",
    highlights: [
      "Área de aproximadamente 216 mil m² às margens da BR-101, com quase 40 mil m² construídos.",
      "Principal equipamento será o novo Hospital Estadual Roberto Arnizaut Silvares, previsto com 340 leitos (incluindo UTI e semi-intensiva).",
      "Espaço reunirá Superintendência Regional de Saúde, Farmácia Cidadã Estadual, CRE, Hemocentro Regional, Rede de Frio e centro de residências médicas.",
      "Na mesma agenda, o DER-ES liberou o tráfego na Ponte sobre o Rio Mariricu, buscando organizar o acesso ao balneário de Guriri.",
    ],
    details:
      "A entrega da edificação ocorreu na manhã de 30 de dezembro de 2026 com a presença do governador Ricardo Ferraço, do secretário de Saúde Kim Barbosa, do prefeito de São Mateus Marcus Batista e do senador eleito Renato Casagrande. Segundo o Governo do ES, a obra integra a estratégia de descentralização da média e alta complexidade fora da Grande Vitória. As autoridades também destacaram a continuidade da segunda fase da macrodrenagem de Guriri. A operação efetiva do hospital ainda depende da conclusão da contratação da Organização Social responsável pela gestão.",
    actors: [
      "Ricardo Ferraço (Governador)",
      "Kim Barbosa (Sesa)",
      "Marcus Batista (Prefeito de São Mateus)",
      "Renato Casagrande (Senador eleito)",
      "DER-ES",
    ],
  },
  {
    id: "es-010-meleiras-barreiras",
    title:
      "Pavimentação da ES-010 entre Meleiras e Barreiras é inaugurada entre Conceição da Barra e São Mateus",
    category: "Infraestrutura",
    secondaryCategory: null,
    city: "Conceição da Barra",
    cities: ["Conceição da Barra", "São Mateus"],
    date: "30 dez 2026",
    sortDate: "2026-12-30T14:50",
    source: "SEG / Governo ES",
    url: "https://seg.es.gov.br/governador-ricardo-inaugura-pavimentacao-da-es-010-entre-meleiras-e-barreiras",
    image: "assets/norte_es_rodovia.jpg",
    imageCaption:
      "Imagem ilustrativa — rodovia litorânea pavimentada em região de dunas e restinga.",
    summary:
      "Trecho de 15,3 km recebeu R$ 22,4 milhões em blocos intertravados e drenagem profunda, ligando o entroncamento de Guriri ao porto da balsa em Meleiras.",
    highlights: [
      "12,3 km ficam em Conceição da Barra e 3 km em São Mateus.",
      "Investimento total informado pela SEG: R$ 22.418.424,75, sob fiscalização do DER-ES.",
      "Intervenção inclui drenagem profunda com bueiros, meio-fio pré-moldado e limite de segurança viária de 40 km/h.",
      "Agenda estadual incluiu ainda a inauguração do Deck do Cais, no Rio Cricaré.",
    ],
    details:
      "A obra atende comunidades de Meleiras e Barreiras e conecta o fluxo turístico entre Guriri e Conceição da Barra. Estiveram presentes o governador Ricardo Ferraço, o senador eleito Renato Casagrande, o diretor-geral do DER-ES Edmar Fraga Rocha e o prefeito de Conceição da Barra Erivan Tavares. Segundo o governo estadual, o objetivo é melhorar mobilidade local e preparar a região para o aumento de movimento no verão.",
    actors: [
      "Erivan Tavares (Prefeito de Conceição da Barra)",
      "Edmar Fraga Rocha (DER-ES)",
      "Ricardo Ferraço (Governador)",
      "Construtora Schimidt Ltda.",
    ],
  },
  {
    id: "acordo-suzano-quilombolas",
    title:
      "Acordo homologado pelo TRF2 prevê repasse de 6,1 mil hectares a 29 comunidades quilombolas",
    category: "Território & Justiça",
    secondaryCategory: "Política & Eleições",
    city: "Conceição da Barra",
    cities: ["Conceição da Barra", "São Mateus"],
    date: "15 dez 2026",
    sortDate: "2026-12-15T16:20",
    source: "Século Diário",
    url: "https://seculodiario.com.br/justiaa/acordo-de-repasse-de-terras-sob-dominio-da-suzano-sera-apresentado-a-quilombolas/",
    image: "assets/norte_es_territorio.jpg",
    imageCaption:
      "Imagem ilustrativa — áreas rurais, agricultura familiar e fragmentos de Mata Atlântica no Norte do ES.",
    summary:
      "Termo envolvendo Suzano, MPF, Incra e Governo do ES encerra ações judiciais de 2013 e 2015 no Sapê do Norte. Parte das áreas questionadas permanece com a empresa.",
    highlights: [
      "Homologação ocorreu em 14/12/2026 no TRF2, com anuência de BNDES e Fundação Cultural Palmares.",
      "Suzano deverá arcar com custos operacionais e cartoriais, além de destinar R$ 1 milhão para desenvolvimento socioeconômico.",
      "As ações tiveram origem na CPI da Aracruz Celulose realizada pela Ales em 2002.",
      "Segundo o Século Diário, os 6,1 mil ha equivalem a 50,9% dos 11.968 ha questionados nas petições iniciais.",
    ],
    details:
      "A superintendente do Incra no Espírito Santo, Penha Lopes, classificou o acordo como “histórico” por encerrar mais de uma década de litígio e avançar na reparação territorial de 29 comunidades do Sapê do Norte (entre Conceição da Barra e São Mateus). Por outro lado, o levantamento do jornal Século Diário aponta que a íntegra do termo ainda não constava nos autos em 15 de dezembro e destaca que quase metade da área originalmente questionada na Justiça Federal permanece sob propriedade da Suzano.",
    actors: [
      "TRF2",
      "MPF e Incra-ES (Penha Lopes)",
      "Suzano S.A.",
      "Governo do ES e BNDES",
      "Comunidades do Sapê do Norte",
    ],
  },
  {
    id: "eleicoes-2026-ales-norte",
    title:
      "Pazolini terá de construir maioria na Assembleia; veja o contraste eleitoral no Norte do ES",
    category: "Política & Eleições",
    secondaryCategory: null,
    city: "Nova Venécia",
    cities: [
      "Nova Venécia",
      "São Mateus",
      "Linhares",
      "Conceição da Barra",
      "Pedro Canário",
      "Montanha",
      "Pinheiros",
      "Ponto Belo",
      "Aracruz",
    ],
    date: "26 out 2026",
    sortDate: "2026-10-26T19:57",
    source: "A Gazeta / Folha Vitória",
    url: "https://www.agazeta.com.br/es/politica/pazolini-tera-de-construir-maioria-na-assembleia-do-es-veja-o-que-dizem-apoiadores-e-opositores-1026",
    image: "assets/norte_es_politica.jpg",
    imageCaption:
      "Imagem ilustrativa — arquitetura cívica institucional no Espírito Santo.",
    summary:
      "Eleito governador com 52,17%, Lorenzo Pazolini (Republicanos) precisará articular com bancada fragmentada na Ales. No Norte, Ricardo Ferraço (MDB) virou o 2º turno em polos como São Mateus e Nova Venécia.",
    highlights: [
      "Na Ales (30 cadeiras), o PL elegeu a maior bancada, com 6 deputados, exigindo negociação ampla para aprovar projetos.",
      "Na disputa estadual, Ferraço (MDB) liderou em Conceição da Barra (68,16%), Ponto Belo (67,18%), Mucurici (64,33%) e São Mateus (58,45%).",
      "Pazolini (Republicanos) venceu em Linhares (58,02%), Aracruz (53,21%) e Sooretama (51,31%).",
      "Na eleição presidencial, Lula venceu nas 9 cidades da região imediata de São Mateus, enquanto Flávio Bolsonaro liderou no ES (56,37%).",
    ],
    details:
      "De acordo com A Gazeta, o cientista político João Gualberto (Ufes) avalia que a governabilidade dependerá de diálogo direto com os 24 deputados de outras legendas além do PL. Os mapas municipais divulgados pelo Folha Vitória com dados do TSE mostram forte clivagem regional: no extremo Norte e na região imediata de São Mateus, os votos se concentraram em Ricardo Ferraço (governo) e Lula (Presidência), enquanto Linhares e Aracruz registraram maioria para Pazolini e Flávio Bolsonaro.",
    actors: [
      "Lorenzo Pazolini (Republicanos)",
      "Ricardo Ferraço (MDB)",
      "Assembleia Legislativa (Ales)",
      "João Gualberto (Ufes)",
    ],
  },
  {
    id: "linhares-seguranca-reveillon",
    title:
      "Linhares mobiliza quase 200 agentes e 90 câmeras para operação de segurança nos balneários",
    category: "Saúde & Segurança",
    secondaryCategory: null,
    city: "Linhares",
    cities: ["Linhares"],
    date: "29 dez 2026",
    sortDate: "2026-12-29T12:00",
    source: "Prefeitura de Linhares",
    url: "https://linhares.es.gov.br/2026/12/29/linhares-monta-forte-esquema-de-seguranca-para-o-reveillon-nos-tres-balnearios-quase-200-agentes-estarao-nas-ruas/",
    image: null,
    imageCaption: null,
    summary:
      "Esquema integra Guarda Civil Municipal, Polícia Militar e DETRO em Pontal do Ipiranga, Regência e Povoação, com reconhecimento facial e leitura de placas.",
    highlights: [
      "Quase 200 agentes da Guarda Civil Municipal atuam integrados com a PM na sede e nos três balneários.",
      "Sala de videomonitoramento montada em Pontal do Ipiranga acompanha quase 90 câmeras em tempo real.",
      "Equipamentos incluem monitoramento 360°, reconhecimento facial e identificação de placas.",
      "Blitze nas entradas e saídas contarão com testes de bafômetro.",
    ],
    details:
      "A operação é coordenada pela Secretaria Municipal de Segurança Pública e Defesa Social, comandada por Eduardo Costa Negro, com atuação operacional da Guarda Civil Municipal sob direção de Diego Bonisenha. A medida acompanha a previsão divulgada pela prefeitura de receber mais de 47 mil pessoas nos três balneários durante a virada de ano.",
    actors: [
      "Eduardo Costa Negro (Semusp Linhares)",
      "Diego Bonisenha (GCM)",
      "Polícia Militar",
      "DETRO",
    ],
  },
  {
    id: "mpes-selo-ouro-seguranca",
    title:
      "MPES concede Selo Ouro de segurança municipal a Ponto Belo, Aracruz e Linhares",
    category: "Saúde & Segurança",
    secondaryCategory: "Política & Eleições",
    city: "Ponto Belo",
    cities: ["Ponto Belo", "Aracruz", "Linhares"],
    date: "04 dez 2026",
    sortDate: "2026-12-04T11:30",
    source: "MPES",
    url: "https://mpes.mp.br/noticias/2026/12/04/ministerio-publico-premia-30-municipios-e-fortalece-a-atuacao-local-em-seguranca-publica/",
    image: null,
    imageCaption: null,
    summary:
      "Ao todo, 30 municípios capixabas foram reconhecidos pelo Ministério Público; 8 alcançaram a categoria Ouro por estruturar conselhos e gestão integrada.",
    highlights: [
      "Critérios avaliam Conselhos Municipais de Segurança, Conselhos sobre Drogas, Gabinetes de Gestão Integrada e Escritórios Sociais.",
      "Entre as 8 cidades com Selo Ouro estão Ponto Belo, Aracruz e Linhares (além de Bom Jesus do Norte, Guarapari, Serra, Vila Velha e Vitória).",
      "Outros 9 municípios receberam Selo Prata e 13 ficaram com Bronze.",
      "Premiação foi criada pelo Centro de Apoio Operacional Criminal (CACR) do MPES.",
    ],
    details:
      "A cerimônia em Vitória reuniu o procurador-geral de Justiça Francisco Martínez Berdeal, o secretário nacional de Segurança Pública Mário Luiz Sarrubbo, o presidente da Amunes Mário Sérgio Lubiana e o promotor Ronald Gomes Lopes (CACR). Segundo o MPES, o selo busca estimular continuidade administrativa e integração ao Sistema Único de Segurança Pública.",
    actors: [
      "Francisco Martínez Berdeal (MPES)",
      "Ronald Gomes Lopes (CACR)",
      "Mário Sérgio Lubiana (Amunes)",
      "Prefeituras premiadas",
    ],
  },
  {
    id: "montanha-covid-eventos",
    title:
      "Com alta de casos de Covid-19, Prefeitura de Montanha cancela eventos comemorativos municipais",
    category: "Saúde & Segurança",
    secondaryCategory: null,
    city: "Montanha",
    cities: ["Montanha"],
    date: "09 dez 2026",
    sortDate: "2026-12-09T14:00",
    source: "g1 Espírito Santo",
    url: "https://g1.globo.com/es/espirito-santo/norte-noroeste-es/noticia/2026/12/09/com-alta-nos-casos-de-covid-cidade-no-es-cancela-eventos-de-natal-e-ensaio-de-escola-de-samba.ghtml",
    image: null,
    imageCaption: null,
    summary:
      "Município registrou 42 novos casos nos primeiros 8 dias de dezembro, superando os 30 acumulados ao longo de todo o ano de 2026 até então.",
    highlights: [
      "Restrições atingiram festas públicas de Natal, ensaios culturais e reuniões administrativas.",
      "Sesa confirmou circulação da linhagem PJ.2.1 no ES, predominante em 53,9% das amostras analisadas pelo Lacen-ES.",
      "Segundo a virologista Paola Cristina Resende (IOC/Fiocruz), as vacinas disponíveis no SUS contemplam a variante e mantêm proteção.",
    ],
    details:
      "A medida preventiva tomada pela gestão municipal em Montanha colocou o alerta sanitário no centro da agenda pública do extremo Norte capixaba em dezembro. Especialistas consultados pelo g1 explicaram que a classificação de linhagens sob monitoramento pela OMS indica maior transmissibilidade, mas não significa automaticamente maior letalidade.",
    actors: [
      "Prefeitura de Montanha",
      "Sesa / Lacen-ES",
      "Paola Cristina Resende (Fiocruz)",
    ],
  },
  {
    id: "quilombo-sao-mateus-certificacao",
    title:
      "Comunidade Manoel Francebilio conquista certificação oficial em São Mateus",
    category: "Território & Justiça",
    secondaryCategory: null,
    city: "São Mateus",
    cities: ["São Mateus"],
    date: "05 nov 2026",
    sortDate: "2026-11-05T18:45",
    source: "Século Diário",
    url: "https://seculodiario.com.br/cidades/quilombo-de-sao-mateus-conquista-reconhecimento-oficial/",
    image: null,
    imageCaption: null,
    summary:
      "Portaria nº 509 da Fundação Cultural Palmares reconhece remanescentes de quilombo; lideranças agora buscam delimitação junto ao Incra e infraestrutura básica.",
    highlights: [
      "Comunidade também é conhecida como Quilombo Manoel Roxo e fica próxima à Ufes e ao Ifes em São Mateus.",
      "Certificação reconhece autodefinição histórica, mas não equivale ainda à delimitação ou titulação das terras.",
      "Reivindicações incluem manutenção de estradas rurais, água, energia e acesso de ambulâncias e transporte escolar em dias de chuva.",
    ],
    details:
      "Publicada no Diário Oficial da União em 5 de novembro (Portaria nº 509/2026), a certificação foi resultado de mobilização comunitária iniciada em 2014 e retomada com levantamento histórico local. Segundo o presidente da associação, Aquiris Francebilio, e o educador social Jorge Alex, o próximo passo é dialogar com o Incra para o processo técnico de regularização fundiária e fortalecimento de serviços públicos na localidade.",
    actors: [
      "Fundação Cultural Palmares",
      "Incra",
      "Aquiris Francebilio",
      "Jorge Alex",
    ],
  },
  {
    id: "linhares-mst-incra",
    title:
      "MST cobra agilidade do Incra e mediação do TJES para evitar despejo de famílias em Linhares",
    category: "Território & Justiça",
    secondaryCategory: "Política & Eleições",
    city: "Linhares",
    cities: ["Linhares"],
    date: "04 nov 2026",
    sortDate: "2026-11-04T15:00",
    source: "Século Diário",
    url: "https://seculodiario.com.br/meio-ambiente/mst-cobra-solucao-do-incra-para-evitar-despejo-de-familias-de-acampamento-em-linhares/",
    image: null,
    imageCaption: null,
    summary:
      "Com prazo judicial de desocupação se aproximando, movimento rural cobra definição da transferência de área e fiscalização do Idaf sobre danos a plantações.",
    highlights: [
      "Indefinição sobre a destinação do terreno ocorre enquanto aguarda agenda de mediação atribuída ao TJES.",
      "Movimento relatou danos causados por gado na área ocupada e solicitou atuação do Idaf para identificar responsáveis.",
      "Reportagem registrou que, até a publicação, não havia confirmação oficial de transferência da área no prazo.",
    ],
    details:
      "O caso evidencia a pauta fundiária ativa no município de Linhares ao lado dos conflitos registrados no Sapê do Norte. O acompanhamento institucional envolve o Incra na esfera federal, o Tribunal de Justiça do Espírito Santo (TJES) na mediação e o Idaf na fiscalização sanitária e agropecuária.",
    actors: ["MST", "Incra", "TJES", "Idaf"],
  },
];

window.ELECTION_DATA = {
  governador: {
    labelA: "Ricardo Ferraço (MDB)",
    labelB: "Lorenzo Pazolini (Rep.)",
    colorA: "var(--chart-a)",
    colorB: "var(--chart-b)",
    stateSummary:
      "Total ES: Pazolini 52,17% (40 cidades) · Ferraço 47,83% (38 cidades)",
    note: "* Marcou virada do 1º para o 2º turno (Pazolini → Ferraço)",
    rows: [
      { city: "Conceição da Barra", a: 68.16, b: 31.84 },
      { city: "Ponto Belo", a: 67.18, b: 32.82 },
      { city: "Mucurici", a: 64.33, b: 35.67 },
      { city: "Pinheiros", a: 62.02, b: 37.98 },
      { city: "Pedro Canário", a: 61.32, b: 38.68 },
      { city: "Jaguaré", a: 59.92, b: 40.08 },
      { city: "São Mateus*", a: 58.45, b: 41.55 },
      { city: "Montanha", a: 58.36, b: 41.64 },
      { city: "Boa Esperança*", a: 53.54, b: 46.46 },
      { city: "Nova Venécia*", a: 50.12, b: 49.88 },
      { city: "Sooretama", a: 48.69, b: 51.31 },
      { city: "Aracruz", a: 46.79, b: 53.21 },
      { city: "Linhares", a: 41.98, b: 58.02 },
      { city: "Média do ES", a: 47.83, b: 52.17, isAvg: true },
    ],
  },
  presidente: {
    labelA: "Lula (PT)",
    labelB: "Flávio Bolsonaro (PL)",
    colorA: "var(--chart-c)",
    colorB: "var(--chart-d)",
    stateSummary:
      "Total ES: Flávio Bolsonaro 56,37% (60 cidades) · Lula 43,63% (18 cidades)",
    note: "No Brasil, Lula venceu o 2º turno por 51,79% a 48,21%.",
    rows: [
      { city: "Conceição da Barra", a: 64.87, b: 35.13 },
      { city: "Ponto Belo", a: 62.22, b: 37.78 },
      { city: "Mucurici", a: 62.1, b: 37.9 },
      { city: "Pinheiros", a: 60.64, b: 39.36 },
      { city: "Pedro Canário", a: 58.77, b: 41.23 },
      { city: "Jaguaré", a: 57.28, b: 42.72 },
      { city: "Montanha", a: 55.37, b: 44.63 },
      { city: "São Mateus", a: 53.82, b: 46.18 },
      { city: "Boa Esperança", a: 52.33, b: 47.67 },
      { city: "Sooretama", a: 48.2, b: 51.8 },
      { city: "Nova Venécia", a: 47.9, b: 52.1 },
      { city: "Aracruz", a: 44.33, b: 55.67 },
      { city: "Linhares", a: 40.0, b: 60.0 },
      { city: "Média do ES", a: 43.63, b: 56.37, isAvg: true },
    ],
  },
};

window.SOURCES = [
  { name: "Governo ES", url: "https://www.es.gov.br/" },
  { name: "SEG-ES", url: "https://seg.es.gov.br/" },
  { name: "MPES", url: "https://mpes.mp.br/" },
  { name: "Pref. de Linhares", url: "https://linhares.es.gov.br/" },
  { name: "g1 Espírito Santo", url: "https://g1.globo.com/es/espirito-santo/" },
  { name: "A Gazeta", url: "https://www.agazeta.com.br/" },
  { name: "Folha Vitória", url: "https://www.folhavitoria.com.br/" },
  { name: "Século Diário", url: "https://seculodiario.com.br/" },
];
