// Acervo modular de Manuscritos e Achados Arqueológicos — Enciclopédia Trama
// Espaço dedicado a grandes descobertas e expedições (Oxirrinco, Mar Morto, etc.)
window.MANUSCRITOS_ACHADOS = [
  {
    id: "oxirrinco",
    nome: "Papiros de Oxirrinco",
    icone: "📜",
    status: "ativo",
    selo: "Em estudo · Acervo inicial",
    local: "Oxirrinco (atual El-Bahnasa, Egito)",
    gmaps: "https://www.google.com/maps/search/?api=1&query=28.5364,30.6531",
    instituicao: "Universidade de Oxford & Egypt Exploration Society",
    periodo: "Descobertos a partir de 1896 · Publicação 1898–2030",
    resumo: "Uma das maiores descobertas arqueológicas de manuscritos antigos do mundo. Nos depósitos de areia seca de Oxirrinco, no Egito, Bernard P. Grenfell e Arthur S. Hunt encontraram centenas de milhares de fragmentos em grego — incluindo alguns dos testemunhos mais antigos dos Evangelhos, das Cartas de Paulo, do Apocalipse, da Septuaginta e dos Ditos de Jesus.",
    projetoNovo: {
      titulo: "Novo Projeto: Christian Books from Oxyrhynchus (2026–2030)",
      codigo: "UKRI6263",
      status: "Em andamento · Não disponível para download",
      descricao: "A Universidade de Oxford está decifrando e preparando a edição crítica de aproximadamente 170 manuscritos cristãos inéditos, previstos para publicação progressiva até 2030.",
      stats: [
        { num: "~120", label: "Antigo Testamento (Septuaginta)", tipo: "at" },
        { num: "~40", label: "Novo Testamento", tipo: "nt" },
        { num: "~10", label: "Pais Apostólicos e Literatura Primitiva", tipo: "lit" }
      ],
      nota: "Separação de escopo: o lote UKRI6263 (2026–2030) ainda está em edição em Oxford e não existe para download. Abaixo reunimos os 10 primeiros volumes históricos em domínio público (1898–1914) com leitura direta na página exata de cada fragmento."
    },
    linksOficiais: [
      { kicker: "Universidade de Oxford", titulo: "Banco de Imagens de Oxirrinco", desc: "Acervo fotográfico oficial da Egypt Exploration Society mantido em Oxford.", url: "https://oxyrhynchus.site.ox.ac.uk/images" },
      { kicker: "Transcrições Gregas", titulo: "Papyri.info", desc: "Base acadêmica mundial com transcrições em grego antigo e metadados P.Oxy.", url: "https://papyri.info" },
      { kicker: "Projeto UKRI6263", titulo: "Christian Books from Oxyrhynchus", desc: "Página oficial do novo projeto 2026–2030 da Faculdade de Clássicas de Oxford.", url: "https://www.classics.ox.ac.uk/christian-books-from-oxyrhynchus-project" },
      { kicker: "Comunicado Oficial", titulo: "Anúncio de Oxford", desc: "Nota oficial sobre a pesquisa e publicação dos ~170 manuscritos inéditos.", url: "https://www.classics.ox.ac.uk/article/christian-books-from-oxyrhynchus" }
    ],
    creditos: "Agradecimento especial à Universidade de Oxford (Faculty of Classics) e à Egypt Exploration Society (EES) pela preservação, pesquisa contínua e disponibilização pública dos Papiros de Oxirrinco (incluindo o projeto Christian Books from Oxyrhynchus — UKRI6263). Reconhecimento também aos editores originais Bernard P. Grenfell & Arthur S. Hunt (1898–1914), ao Internet Archive pela digitalização em domínio público e ao portal Papyri.info pelas transcrições gregas abertas.",
    volumes: [
      {
        vol: 1, titulo: "Volume I (Part I)", ano: 1898, faixa: "P.Oxy. 1–158", paginas: 330, ident: "oxyrhynchuspapyr01grenuoft",
        destaques: [
          { num: 1, poxy: "P.Oxy. 1", texto: "Ditos de Jesus (Evangelho de Tomé)", cat: "Literatura Primitiva", sec: "Séc. III", pg: 25, resumo: "Célebre folha com sete ditos de Jesus ('Jesus disse...'), posteriormente identificados como a versão grega do Evangelho de Tomé." },
          { num: 2, poxy: "P.Oxy. 2 (𝔓¹)", texto: "Evangelho de Mateus (Mt 1:1–20)", cat: "Novo Testamento", sec: "Séc. III", pg: 28, resumo: "Folha de códice com a genealogia de Jesus; um dos testemunhos mais antigos preservados de Mateus." },
          { num: 3, poxy: "P.Oxy. 3", texto: "Evangelho de Marcos (Mc 10–11)", cat: "Novo Testamento", sec: "Séc. V–VI", pg: 31, resumo: "Pergaminho com trechos da cura de Bartimeu e da entrada em Jerusalém." },
          { num: 5, poxy: "P.Oxy. 5", texto: "Fragmento Patrístico (Profecia)", cat: "Literatura Primitiva", sec: "Séc. III–IV", pg: 33, resumo: "Texto cristão primitivo sobre o espírito profético na Igreja (frequentemente associado a Melitão de Sardes)." }
        ]
      },
      {
        vol: 2, titulo: "Volume II (Part II)", ano: 1899, faixa: "P.Oxy. 208–400", paginas: 396, ident: "oxyrhynchuspappt02grenuoft",
        destaques: [
          { num: 208, poxy: "P.Oxy. 208 (𝔓⁵)", texto: "Evangelho de São João (Jo 1 e 20)", cat: "Novo Testamento", sec: "Séc. III", pg: 17, resumo: "Duas folhas de códice de papiro trazendo o testemunho de João Batista e a aparição de Jesus a Maria Madalena." },
          { num: 209, poxy: "P.Oxy. 209 (𝔓¹⁰)", texto: "Epístola aos Romanos (Rm 1:1–7)", cat: "Novo Testamento", sec: "Início Séc. IV", pg: 27, resumo: "Exercício escolar de escrita contendo a saudação inicial de Paulo aos cristãos de Roma." },
          { num: 210, poxy: "P.Oxy. 210", texto: "Evangelho Não Canônico", cat: "Literatura Primitiva", sec: "Séc. III", pg: 28, resumo: "Fragmento de evangelho apócrifo com paralelos aos evangelhos sinóticos sobre a árvore boa e o bom fruto." }
        ]
      },
      {
        vol: 3, titulo: "Volume III (Part III)", ano: 1903, faixa: "P.Oxy. 401–653", paginas: 374, ident: "oxyrhynchuspapyr03gren",
        destaques: [
          { num: 401, poxy: "P.Oxy. 401", texto: "Gênesis (Gn 14–15, Septuaginta)", cat: "Antigo Testamento", sec: "Séc. V", pg: 17, resumo: "Fragmento de pergaminho com a promessa de Deus a Abraão." },
          { num: 402, poxy: "P.Oxy. 402 (𝔓⁹)", texto: "1ª Epístola de São João (1 Jo 4:11–17)", cat: "Novo Testamento", sec: "Séc. III", pg: 18, resumo: "Um dos fragmentos mais antigos preservados de 1 João, abordando o amor de Deus." },
          { num: 404, poxy: "P.Oxy. 404", texto: "Pastor de Hermas (Símile X)", cat: "Literatura Primitiva", sec: "Séc. III–IV", pg: 23, resumo: "Testemunho grego de um dos escritos cristãos mais populares dos primeiros séculos." },
          { num: 405, poxy: "P.Oxy. 405", texto: "Ireneu de Lyon, Contra as Heresias", cat: "Literatura Primitiva", sec: "Fim Séc. II / Início III", pg: 26, resumo: "Cópia quase contemporânea ao autor (~180 d.C.), comprovando a rápida circulação da obra no Egito." }
        ]
      },
      {
        vol: 4, titulo: "Volume IV (Part IV)", ano: 1904, faixa: "P.Oxy. 654–839", paginas: 346, ident: "oxyrhynchuspapyr04gren",
        destaques: [
          { num: 654, poxy: "P.Oxy. 654", texto: "Novos Ditos de Jesus (Prólogo de Tomé)", cat: "Literatura Primitiva", sec: "Séc. III", pg: 17, resumo: "Contém a introdução e os primeiros cinco ditos do Evangelho de Tomé em grego." },
          { num: 655, poxy: "P.Oxy. 655", texto: "Evangelho de Tomé (Ditos 36–39)", cat: "Literatura Primitiva", sec: "Séc. III", pg: 38, resumo: "Ditos sobre não se inquietar com o que vestir e o exemplo dos lírios." },
          { num: 656, poxy: "P.Oxy. 656", texto: "Gênesis (Gn 14–27, Septuaginta)", cat: "Antigo Testamento", sec: "Séc. II–III", pg: 44, resumo: "Um dos códices mais antigos da Septuaginta, notável pelo tratamento do nome divino." },
          { num: 657, poxy: "P.Oxy. 657 (𝔓¹³)", texto: "Epístola aos Hebreus (Hb 2–5; 10–12)", cat: "Novo Testamento", sec: "Séc. III", pg: 52, resumo: "Extenso rolo copiado no verso de um epítome de Tito Lívio; testemunho crucial de Hebreus." }
        ]
      },
      {
        vol: 5, titulo: "Volume V (Part V)", ano: 1908, faixa: "P.Oxy. 840–844", paginas: 378, ident: "pt5oxyrhynchuspa00grenuoft",
        destaques: [
          { num: 840, poxy: "P.Oxy. 840", texto: "Evangelho Não Canônico (Templo)", cat: "Literatura Primitiva", sec: "Séc. IV", pg: 11, resumo: "Pequena folha de pergaminho (amuleto) narrando debate entre Jesus e um sumo sacerdote fariseu sobre pureza ritual." }
        ]
      },
      {
        vol: 6, titulo: "Volume VI (Part VI)", ano: 1908, faixa: "P.Oxy. 845–1006", paginas: 420, ident: "oxyrhynchuspappt06grenuoft",
        destaques: [
          { num: 846, poxy: "P.Oxy. 846", texto: "Profeta Amós (Am 2:6–12, Septuaginta)", cat: "Antigo Testamento", sec: "Séc. VI", pg: 21, resumo: "Fragmento de pergaminho da Septuaginta com o oráculo contra Israel." },
          { num: 847, poxy: "P.Oxy. 847 (0162)", texto: "Evangelho de São João (Jo 2:11–22)", cat: "Novo Testamento", sec: "Séc. IV", pg: 22, resumo: "Pergaminho com o relato das bodas de Caná e da purificação do Templo." },
          { num: 848, poxy: "P.Oxy. 848 (0163)", texto: "Apocalipse (Ap 16:17–20)", cat: "Novo Testamento", sec: "Séc. V", pg: 24, resumo: "Trecho de pergaminho descrevendo a sétima taça do Apocalipse." },
          { num: 849, poxy: "P.Oxy. 849", texto: "Atos de Pedro", cat: "Literatura Primitiva", sec: "Séc. IV", pg: 24, resumo: "Raro testemunho grego antigo dos Atos apócrifos de Pedro." },
          { num: 850, poxy: "P.Oxy. 850", texto: "Atos de João", cat: "Literatura Primitiva", sec: "Séc. IV", pg: 30, resumo: "Folha de códice preservando episódios dos Atos apócrifos de João." }
        ]
      },
      {
        vol: 7, titulo: "Volume VII (Part VII)", ano: 1910, faixa: "P.Oxy. 1007–1072", paginas: 308, ident: "oxyrhynchuspapyr07gren",
        destaques: [
          { num: 1007, poxy: "P.Oxy. 1007", texto: "Gênesis (Gn 2–3, Septuaginta)", cat: "Antigo Testamento", sec: "Séc. III", pg: 17, resumo: "Célebre papiro que emprega o Tetragrama abreviado em caracteres paleo-hebraicos dentro do texto grego." },
          { num: 1008, poxy: "P.Oxy. 1008 (𝔓¹⁵)", texto: "1ª Epístola aos Coríntios (1 Co 7–8)", cat: "Novo Testamento", sec: "Séc. III", pg: 21, resumo: "Folha de códice com orientações de Paulo sobre casamento e alimentos sacrificados." },
          { num: 1009, poxy: "P.Oxy. 1009 (𝔓¹⁶)", texto: "Epístola aos Filipenses (Fp 3–4)", cat: "Novo Testamento", sec: "Séc. III–IV", pg: 24, resumo: "Fragmento de papiro com exortações à perseverança e à paz." }
        ]
      },
      {
        vol: 8, titulo: "Volume VIII (Part VIII)", ano: 1911, faixa: "P.Oxy. 1073–1165", paginas: 354, ident: "oxyrhynchuspapyr08grenuoft",
        destaques: [
          { num: 1073, poxy: "P.Oxy. 1073", texto: "Gênesis (Vetus Latina, Gn 5–6)", cat: "Antigo Testamento", sec: "Séc. IV", pg: 19, resumo: "Raro fragmento da antiga tradução latina pré-Vulgata preservado no Egito." },
          { num: 1075, poxy: "P.Oxy. 1075", texto: "Êxodo (Ex 40:26–32, Septuaginta)", cat: "Antigo Testamento", sec: "Séc. III", pg: 23, resumo: "Rolo de papiro do Êxodo em cujo verso foi copiado o Apocalipse (P.Oxy. 1079)." },
          { num: 1078, poxy: "P.Oxy. 1078 (𝔓¹⁷)", texto: "Epístola aos Hebreus (Hb 9:12–19)", cat: "Novo Testamento", sec: "Séc. IV", pg: 29, resumo: "Trecho teológico sobre o sacrifício de Cristo e a Nova Aliança." },
          { num: 1079, poxy: "P.Oxy. 1079 (𝔓¹⁸)", texto: "Apocalipse (Ap 1:4–7)", cat: "Novo Testamento", sec: "Séc. III–IV", pg: 31, resumo: "Um dos fragmentos mais antigos do Apocalipse, escrito no verso do rolo de Êxodo." }
        ]
      },
      {
        vol: 9, titulo: "Volume IX (Part IX)", ano: 1912, faixa: "P.Oxy. 1166–1223", paginas: 344, ident: "pt9oxyrhynchuspa00grenuoft",
        destaques: [
          { num: 1166, poxy: "P.Oxy. 1166", texto: "Gênesis (Gn 16:8–12, Septuaginta)", cat: "Antigo Testamento", sec: "Séc. III", pg: 19, resumo: "Rolo de papiro com o encontro do anjo com Agar." },
          { num: 1170, poxy: "P.Oxy. 1170 (𝔓¹⁹)", texto: "Evangelho de Mateus (Mt 10:32–11:5)", cat: "Novo Testamento", sec: "Séc. IV–V", pg: 25, resumo: "Ensinamentos aos discípulos e resposta de Jesus aos mensageiros de João Batista." },
          { num: 1171, poxy: "P.Oxy. 1171 (𝔓²⁰)", texto: "Epístola de Tiago (Tg 2:19–3:9)", cat: "Novo Testamento", sec: "Séc. III", pg: 27, resumo: "Um dos manuscritos mais antigos de Tiago (fé sem obras e domínio da língua)." },
          { num: 1172, poxy: "P.Oxy. 1172", texto: "Pastor de Hermas (Símile II)", cat: "Literatura Primitiva", sec: "Séc. IV", pg: 29, resumo: "Parábola do olmo e da videira sobre a cooperação entre ricos e pobres." }
        ]
      },
      {
        vol: 10, titulo: "Volume X (Part X)", ano: 1914, faixa: "P.Oxy. 1224–1350", paginas: 350, ident: "oxyrhynchusppt1000grenuoft",
        destaques: [
          { num: 1224, poxy: "P.Oxy. 1224", texto: "Evangelho Não Canônico", cat: "Literatura Primitiva", sec: "Séc. IV", pg: 19, resumo: "Ditos de Jesus sobre comer com pecadores e orar pelos inimigos." },
          { num: 1226, poxy: "P.Oxy. 1226", texto: "Salmos (Sl 7–8, Septuaginta)", cat: "Antigo Testamento", sec: "Séc. III–IV", pg: 29, resumo: "Códice de papiro preservando os Salmos 7 e 8 na versão grega." },
          { num: 1228, poxy: "P.Oxy. 1228 (𝔓²²)", texto: "Evangelho de São João (Jo 15–16)", cat: "Novo Testamento", sec: "Séc. III", pg: 32, resumo: "Raro fragmento do Evangelho de João copiado em formato de rolo, não de códice." },
          { num: 1229, poxy: "P.Oxy. 1229 (𝔓²³)", texto: "Epístola de Tiago (Tg 1:10–18)", cat: "Novo Testamento", sec: "Início Séc. III", pg: 34, resumo: "Antigo testemunho da Carta de Tiago sobre provações e sabedoria." },
          { num: 1230, poxy: "P.Oxy. 1230 (𝔓²⁴)", texto: "Apocalipse (Ap 5–6)", cat: "Novo Testamento", sec: "Séc. IV", pg: 36, resumo: "Visão do Cordeiro abrindo os selos e os cavaleiros do Apocalipse." }
        ]
      }
    ]
  },
  {
    id: "mar_morto",
    nome: "Manuscritos do Mar Morto",
    icone: "🏺",
    status: "ativo",
    tipo: "rolos",
    selo: "Em estudo · Acervo de Qumran",
    local: "Cavernas de Qumran (Deserto da Judeia)",
    gmaps: "https://www.google.com/maps/search/?api=1&query=31.7414,35.4592",
    instituicao: "Museu de Israel (Santuário do Livro) & Autoridade de Antiguidades de Israel (IAA)",
    periodo: "Descobertos a partir de 1947 · Textos do Séc. III a.C. ao Séc. I d.C.",
    resumo: "Rolos em hebraico, aramaico e grego encontrados nas cavernas de Qumran, às margens do Mar Morto. Incluem os manuscritos bíblicos mais antigos já descobertos — como o Grande Rolo de Isaías — além de regras comunitárias, comentários proféticos e escritos apocalípticos do período do Segundo Templo.",
    categorias: [
      "Bíblico (Antigo Testamento)",
      "Comunidade / Essênios",
      "Apócrifo / Não Canônico"
    ],
    metricas: [
      { label: "Rolos em Destaque", valor: "7" },
      { label: "Cavernas Principais", valor: "1, 3 e 11" },
      { label: "Datação dos Textos", valor: "Séc. II a.C. – I d.C." },
      { label: "Portais Oficiais", valor: "Museu de Israel & IAA" }
    ],
    rolos: [
      {
        codigo: "1QIsaᵃ",
        titulo: "Grande Rolo de Isaías",
        cat: "Bíblico (Antigo Testamento)",
        datacao: "~125 a.C.",
        caverna: "Caverna 1",
        resumo: "O manuscrito bíblico completo mais antigo e mais bem preservado do Mar Morto, contendo todos os 66 capítulos do livro do profeta Isaías em um rolo de 7,34 metros.",
        urlOficial: "https://www.deadseascrolls.org.il/explore-the-archive/manuscript/1QIsaa-1",
        fonteOficial: "Leon Levy (IAA)",
        urlSecundaria: "http://dss.collections.imj.org.il/isaiah",
        fonteSecundaria: "Museu de Israel"
      },
      {
        codigo: "11Q19 / 11QTa",
        titulo: "Rolo do Templo",
        cat: "Apócrifo / Não Canônico",
        datacao: "~Séc. I a.C.",
        caverna: "Caverna 11",
        resumo: "O mais longo de todos os rolos encontrados em Qumran (mais de 8 metros), detalhando leis rituais, festas e a arquitetura de um Templo idealizado em Jerusalém.",
        urlOficial: "https://www.deadseascrolls.org.il/explore-the-archive/manuscript/11Q19-1",
        fonteOficial: "Leon Levy (IAA)",
        urlSecundaria: "http://dss.collections.imj.org.il/temple",
        fonteSecundaria: "Museu de Israel"
      },
      {
        codigo: "1QS",
        titulo: "Regra da Comunidade",
        cat: "Comunidade / Essênios",
        datacao: "~100–75 a.C.",
        caverna: "Caverna 1",
        resumo: "Manual de disciplina, rituais de iniciação, pureza e vida comunitária que regia o cotidiano e a teologia da comunidade de Qumran.",
        urlOficial: "https://www.deadseascrolls.org.il/explore-the-archive/manuscript/1QS-1",
        fonteOficial: "Leon Levy (IAA)",
        urlSecundaria: "http://dss.collections.imj.org.il/community",
        fonteSecundaria: "Museu de Israel"
      },
      {
        codigo: "1QM",
        titulo: "Rolo da Guerra",
        cat: "Comunidade / Essênios",
        datacao: "~Séc. I a.C.",
        caverna: "Caverna 1",
        resumo: "Texto apocalíptico e litúrgico que descreve a batalha escatológica final entre os 'Filhos da Luz' e os 'Filhos das Trevas', com instruções militares e orações.",
        urlOficial: "https://www.deadseascrolls.org.il/explore-the-archive/manuscript/1QM-1",
        fonteOficial: "Leon Levy (IAA)",
        urlSecundaria: "http://dss.collections.imj.org.il/war",
        fonteSecundaria: "Museu de Israel"
      },
      {
        codigo: "1QpHab",
        titulo: "Comentário (Pesher) de Habacuque",
        cat: "Bíblico (Antigo Testamento)",
        datacao: "~Séc. I a.C.",
        caverna: "Caverna 1",
        resumo: "Comentário versículo a versículo dos dois primeiros capítulos de Habacuque, aplicando as profecias diretamente à história da comunidade e ao 'Mestre da Justiça'.",
        urlOficial: "https://www.deadseascrolls.org.il/explore-the-archive/manuscript/1QpHab-1",
        fonteOficial: "Leon Levy (IAA)",
        urlSecundaria: "http://dss.collections.imj.org.il/habakkuk",
        fonteSecundaria: "Museu de Israel"
      },
      {
        codigo: "3Q15",
        titulo: "Rolo de Cobre",
        cat: "Comunidade / Essênios",
        datacao: "~Séc. I d.C.",
        caverna: "Caverna 3",
        resumo: "Único manuscrito do Mar Morto gravado em lâminas de metal (cobre) em vez de pergaminho ou papiro, listando 64 esconderijos de tesouros em ouro e prata.",
        urlOficial: "https://www.deadseascrolls.org.il/explore-the-archive/manuscript/3Q15-1",
        fonteOficial: "Leon Levy (IAA)"
      },
      {
        codigo: "11Q5 / 11QPsᵃ",
        titulo: "Rolo de Salmos",
        cat: "Bíblico (Antigo Testamento)",
        datacao: "~Séc. I d.C.",
        caverna: "Caverna 11",
        resumo: "Preserva dezenas de salmos bíblicos conhecidos ao lado de composições adicionais e salmos em ordem distinta da tradição massorética padrão.",
        urlOficial: "https://www.deadseascrolls.org.il/explore-the-archive/manuscript/11Q5-1",
        fonteOficial: "Leon Levy (IAA)"
      }
    ],
    linksOficiais: [
      {
        kicker: "Autoridade de Antiguidades de Israel",
        titulo: "The Leon Levy Dead Sea Scrolls Digital Library",
        desc: "Biblioteca digital oficial da IAA com milhares de fragmentos, fotografias multiespectrais e fichas catalográficas completas.",
        url: "https://www.deadseascrolls.org.il/"
      },
      {
        kicker: "Museu de Israel / Google",
        titulo: "The Digital Dead Sea Scrolls",
        desc: "Visualização interativa em altíssima resolução dos principais rolos do Santuário do Livro (acesso via HTTP).",
        url: "http://dss.collections.imj.org.il/"
      }
    ],
    creditos: "Agradecimento e homenagem ao Museu de Israel (The Digital Dead Sea Scrolls — Santuário do Livro, em parceria com o Google) e à Autoridade de Antiguidades de Israel (The Leon Levy Dead Sea Scrolls Digital Library) pela conservação, pesquisa científica e disponibilização gratuita dos Manuscritos do Mar Morto para todo o mundo."
  }
];
