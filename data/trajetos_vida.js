// Trajetos de vida (Resumo cronológico para o botão "Ver vida no mapa")
// Você pode ir trazendo novos trajetos do NotebookLM e adicionar aqui pelo id do personagem.
window.TRAJETOS_VIDA = {
  jesus: [
    { ano: "~4 a.C.", local: "Belém (Judeia)", lat: 31.7054, lng: 35.2024, resumo: "Nascimento de Jesus segundo os Evangelhos, em Belém." },
    { ano: "~4 – 2 a.C.", local: "Egito (Fuga)", lat: 30.0055, lng: 31.2310, resumo: "Fuga da Sagrada Família com José e Maria para escapar da perseguição de Herodes." },
    { ano: "~2 a.C. – 27 d.C.", local: "Nazaré (Galileia)", lat: 32.7019, lng: 35.3035, resumo: "Infância, juventude e vida oculta com Maria e José, antes do ministério público." },
    { ano: "~8 d.C.", local: "Jerusalém (Templo — 12 anos)", lat: 31.7781, lng: 35.2354, resumo: "Episódio em que Jesus fica no Templo entre os doutores; tradição familiar preservada por Maria." },
    { ano: "~27 d.C.", local: "Rio Jordão", lat: 31.8371, lng: 35.5506, resumo: "Batismo por João Batista e início oficial da missão pública." },
    { ano: "~27 d.C.", local: "Deserto da Judeia", lat: 31.8740, lng: 35.4310, resumo: "Quarenta dias de retiro, jejum e preparação antes de começar a pregar." },
    { ano: "~27 – 30 d.C.", local: "Cafarnaum (Galileia)", lat: 32.8806, lng: 35.5750, resumo: "Base da pregação na Galileia, chamado dos apóstolos e milagres junto ao mar." },
    { ano: "~28 – 29 d.C.", local: "Caná / Galileia", lat: 32.7478, lng: 35.3396, resumo: "Bodas de Caná e caminhadas pelas vilas da Galileia anunciando o Reino." },
    { ano: "~30 – 33 d.C.", local: "Jerusalém (Paixão e Crucificação)", lat: 31.7767, lng: 35.2345, resumo: "Entrada em Jerusalém, Última Ceia, prisão, julgamento sob Pôncio Pilatos e crucificação no Gólgota." }
  ],
  pedro: [
    { ano: "~1 d.C.", local: "Betsaida (Galileia)", lat: 32.9102, lng: 35.6305, resumo: "Origem de Simão Pedro, pescador no Mar da Galileia." },
    { ano: "~27 – 30 d.C.", local: "Cafarnaum (Galileia)", lat: 32.8806, lng: 35.5750, resumo: "Casa de Pedro; ponto central enquanto seguia Jesus na Galileia." },
    { ano: "~30 – 44 d.C.", local: "Jerusalém", lat: 31.7767, lng: 35.2345, resumo: "Lidera a comunidade cristã inicial após Pentecostes; é preso e depois deixa a cidade." },
    { ano: "~44 – 50 d.C.", local: "Antioquia (Síria)", lat: 36.2021, lng: 36.1604, resumo: "Atua como primeiro bispo/líder da forte comunidade de Antioquia (onde surgiu o nome 'cristãos')." },
    { ano: "~60 – 64/67 d.C.", local: "Roma (Itália)", lat: 41.9022, lng: 12.4539, resumo: "Prega na capital do Império e sofre martírio sob Nero. Deixa sua herança ligada à Igreja de Roma." }
  ],
  paulo: [
    { ano: "~5 d.C.", local: "Tarso (Cilícia / Turquia)", lat: 36.9167, lng: 34.8950, resumo: "Nascimento de Saulo, judeu fariseu e cidadão romano." },
    { ano: "~33 – 36 d.C.", local: "Estrada de Damasco (Síria)", lat: 33.5138, lng: 36.2765, resumo: "Encontro com Jesus ressuscitado e conversão ao cristianismo." },
    { ano: "~46 – 57 d.C.", local: "Antioquia (Base missionária)", lat: 36.2021, lng: 36.1604, resumo: "Ponto de partida das viagens missionárias pelo Mediterrâneo." },
    { ano: "~50 – 51 d.C.", local: "Corinto (Grécia)", lat: 37.9060, lng: 22.8803, resumo: "Funda a comunidade e escreve algumas das cartas mais antigas do Novo Testamento (ex.: 1 Tessalonicenses)." },
    { ano: "~52 – 55 d.C.", local: "Éfeso (Turquia)", lat: 37.9497, lng: 27.3639, resumo: "Longa permanência pregando e escrevendo cartas às comunidades." },
    { ano: "~58 – 60 d.C.", local: "Cesareia Marítima (Israel)", lat: 32.5000, lng: 34.8917, resumo: "Preso por cerca de dois anos no litoral romano antes de apelar a César e embarcar para Roma." },
    { ano: "~61 – 67 d.C.", local: "Roma (Itália)", lat: 41.9028, lng: 12.4964, resumo: "Prisão domiciliar, pregação e martírio sob o imperador Nero." }
  ],
  joao: [
    { ano: "~10 d.C.", local: "Galileia / Betsaida", lat: 32.9102, lng: 35.6305, resumo: "Pescador, irmão de Tiago Maior e um dos discípulos mais próximos de Jesus." },
    { ano: "~30 – 50 d.C.", local: "Jerusalém", lat: 31.7767, lng: 35.2345, resumo: "Aos pés da cruz recebe Maria sob seus cuidados e é uma das colunas da Igreja inicial." },
    { ano: "~65 – 95 d.C.", local: "Éfeso (Turquia)", lat: 37.9497, lng: 27.3639, resumo: "Centro da tradição joanina; forma discípulos como Policarpo." },
    { ano: "~95 d.C.", local: "Ilha de Patmos (Grécia)", lat: 37.3100, lng: 26.5400, resumo: "Exílio sob Domiciano, onde a tradição situa a escrita do Apocalipse." },
    { ano: "~100 d.C.", local: "Éfeso (Turquia)", lat: 37.9497, lng: 27.3639, resumo: "Retorno após o exílio e morte em idade avançada." }
  ],
  tiago_maior: [
    { ano: "~1 – 28 d.C.", local: "Betsaida / Galileia (Israel)", lat: 32.9102, lng: 35.6305, resumo: "Nascimento na Galileia, filho de Zebedeu e irmão de João Evangelista; pescador e sócio de Pedro e André." },
    { ano: "~28 – 30 d.C.", local: "Cafarnaum / Mar da Galileia", lat: 32.8806, lng: 35.5750, resumo: "Chamado por Jesus junto ao lago; integra o círculo íntimo (Pedro, Tiago e João) na Transfiguração e em momentos decisivos." },
    { ano: "~30 – 33 d.C.", local: "Jerusalém", lat: 31.7767, lng: 35.2345, resumo: "Última Ceia, Getsêmani e testemunha da Ressurreição e de Pentecostes." },
    { ano: "~36 – 40 d.C.", local: "Saragoça (Espanha — Tradição)", lat: 41.6488, lng: -0.8891, resumo: "Segundo a tradição católica, enquanto pregava na Hispânia, Nossa Senhora (ainda em vida em Éfeso) apareceu sobre um pilar encorajando-o a seguir a missão e retornar depois a Jerusalém." },
    { ano: "~40 – 44 d.C.", local: "Braga / Rates (Portugal — Tradição)", lat: 41.5454, lng: -8.4265, resumo: "Segundo a tradição luso-galaica, evangelizou o noroeste da Península Ibérica (Bracara Augusta / Rates) e ordenou São Pedro de Rates como primeiro bispo de Braga (~45 d.C.)." },
    { ano: "~44 d.C.", local: "Jerusalém (Martírio)", lat: 31.7683, lng: 35.2137, resumo: "Retorna à Judeia e torna-se o primeiro apóstolo mártir: decapitado à espada por ordem do rei Herodes Agripa I (Atos 12,1–3)." },
    { ano: "~44 – 813 d.C.", local: "Santiago de Compostela (Espanha — Tradição)", lat: 42.8806, lng: -8.5444, resumo: "Tradição da trasladação do corpo para a Galícia, descoberta do túmulo pelo eremita Paio e o bispo Teodomiro (~813) — origem do Caminho de Santiago." }
  ],
  clemente: [
    { ano: "~35 d.C.", local: "Roma (Itália)", lat: 41.9028, lng: 12.4964, resumo: "Ligado à primeira geração da Igreja de Roma; conheceu a tradição de Pedro e Paulo." },
    { ano: "~88 – 99 d.C.", local: "Roma — Epistola a Corinto", lat: 41.8894, lng: 12.4975, resumo: "Como bispo de Roma, escreve a famosa carta aos Coríntios (1 Clemente) preservando a paz e a sucessão apostólica." },
    { ano: "~99 d.C.", local: "Roma / Tradição do exílio", lat: 44.6167, lng: 33.5254, resumo: "Segundo a tradição tardia, teria sido exilado e martirizado na Crimeia (Quersoneso)." }
  ],
  inacio: [
    { ano: "~35 – 107 d.C.", local: "Antioquia (Síria)", lat: 36.2021, lng: 36.1604, resumo: "Bispo de Antioquia, discípulo ligado à geração dos apóstolos; preso sob Trajano." },
    { ano: "~107 d.C.", local: "Esmirna (Turquia)", lat: 38.4237, lng: 27.1428, resumo: "Na viagem acorrentado até Roma, encontra Policarpo e escreve 4 cartas (inclusive a dos Romanos)." },
    { ano: "~107 d.C.", local: "Trôade (Turquia)", lat: 39.7547, lng: 26.1564, resumo: "Escreve mais 3 cartas antes de embarcar para a Europa." },
    { ano: "~107 d.C.", local: "Roma (Itália)", lat: 41.8902, lng: 12.4922, resumo: "Martírio nas feras do anfiteatro; suas 7 cartas viram testemunho fundamental da Igreja primitiva." }
  ],
  policarpo: [
    { ano: "~69 d.C.", local: "Esmirna (Turquia)", lat: 38.4237, lng: 27.1428, resumo: "Cresceu na Ásia Menor e foi instruído diretamente por quem conviveu com Jesus (João)." },
    { ano: "~107 – 150 d.C.", local: "Esmirna — Bispo e mestre", lat: 38.4192, lng: 27.1287, resumo: "Recebe Inácio de Antioquia e forma jovens como Irineu de Lyon." },
    { ano: "~154 d.C.", local: "Roma (Itália)", lat: 41.9028, lng: 12.4964, resumo: "Viaja para dialogar com o papa Aniceto sobre a data da Páscoa." },
    { ano: "~155 d.C.", local: "Esmirna (Martírio)", lat: 38.4237, lng: 27.1428, resumo: "Martirizado aos 86 anos; elo direto entre João e a geração seguinte (Irineu)." }
  ],
  irineu: [
    { ano: "~130 d.C.", local: "Esmirna (Turquia)", lat: 38.4237, lng: 27.1428, resumo: "Nasce na Ásia Menor e ouve pessoalmente São Policarpo contar sobre João." },
    { ano: "~177 d.C.", local: "Lyon (França)", lat: 45.7640, lng: 4.8357, resumo: "Torna-se bispo de Lyon e escreve 'Contra as Heresias', defendendo a fé apostólica." },
    { ano: "~202 d.C.", local: "Lyon (França)", lat: 45.7578, lng: 4.8320, resumo: "Final de sua vida; sua obra consolida a lista dos 4 Evangelhos e a sucessão dos bispos." }
  ],
  maria_nazare: [
    { ano: "~18 a.C.", local: "Nazaré (Galileia)", lat: 32.7019, lng: 35.3035, resumo: "Anunciação do Anjo Gabriel e juventude em Nazaré." },
    { ano: "~5 a.C.", local: "Ein Karem (Judeia)", lat: 31.7681, lng: 35.1628, resumo: "Visitação à sua prima Santa Isabel, mãe de João Batista." },
    { ano: "~4 a.C.", local: "Belém (Judeia)", lat: 31.7054, lng: 35.2024, resumo: "Nascimento de Jesus em Belém." },
    { ano: "~4 – 2 a.C.", local: "Egito (Fuga)", lat: 30.0055, lng: 31.2310, resumo: "Refúgio com José e Jesus para escapar de Herodes." },
    { ano: "~2 a.C. – 30 d.C.", local: "Nazaré (Galileia)", lat: 32.7019, lng: 35.3035, resumo: "Cria Jesus e guarda na memória as histórias da infância." },
    { ano: "~30 – 33 d.C.", local: "Jerusalém (Calvário / Cenáculo)", lat: 31.7785, lng: 35.2296, resumo: "Permanece aos pés da cruz, onde Jesus a confia a João, e está presente em Pentecostes." },
    { ano: "~40 – 50 d.C.", local: "Éfeso (Turquia)", lat: 37.9497, lng: 27.3639, resumo: "Segundo a tradição, vive seus últimos anos sob os cuidados de São João." }
  ],
  jose_nazare: [
    { ano: "~1º séc. a.C.", local: "Belém / Nazaré", lat: 32.7019, lng: 35.3035, resumo: "Carpinteiro da linhagem de Davi, noivo e esposo de Maria em Nazaré." },
    { ano: "~4 a.C.", local: "Belém (Judeia)", lat: 31.7054, lng: 35.2024, resumo: "Acolhe o nascimento de Jesus durante o recenseamento." },
    { ano: "~4 – 2 a.C.", local: "Egito (Fuga)", lat: 30.0055, lng: 31.2310, resumo: "Conduz a Sagrada Família em segurança para fugir de Herodes." },
    { ano: "~2 a.C. – 27 d.C.", local: "Nazaré (Galileia)", lat: 32.7019, lng: 35.3035, resumo: "Retorna para Nazaré, cria Jesus e lhe ensina o ofício de artesão." }
  ],
  joao_batista: [
    { ano: "~5 a.C.", local: "Ein Karem (Judeia)", lat: 31.7681, lng: 35.1628, resumo: "Nascimento de João, filho de Zacarias e Isabel." },
    { ano: "~26 – 28 d.C.", local: "Deserto da Judeia / Rio Jordão", lat: 31.8371, lng: 35.5506, resumo: "Prega conversão e batiza Jesus no Rio Jordão." },
    { ano: "~28 – 29 d.C.", local: "Maqueronte (Jordânia)", lat: 31.5667, lng: 35.6333, resumo: "Prisão e martírio por ordem de Herodes Antipas." }
  ],
  lazaro: [
    { ano: "~1º séc. d.C.", local: "Betânia (próx. a Jerusalém)", lat: 31.7712, lng: 35.2611, resumo: "Casa de Marta, Maria e Lázaro; local onde Jesus o ressuscitou." },
    { ano: "~40 – 70 d.C.", local: "Kition / Larnaca (Chipre)", lat: 34.9167, lng: 33.6333, resumo: "Tradição oriental: torna-se bispo da ilha de Chipre." },
    { ano: "~45 – 70 d.C.", local: "Marselha (França)", lat: 43.2965, lng: 5.3698, resumo: "Tradição ocidental: chega à Provença com Marta e Maria para pregar." }
  ]
};

// Segundo mapa de Jesus: Últimas 24 horas em Jerusalém (baseado em "Ultimas horas de Jesus.pdf")
window.TRAJETOS_ESPECIAIS = {
  jesus: [
    {
      id: "ultimas_24h",
      label: "✝️ Últimas 24h em Jerusalém (Crucificação)",
      stops: [
        { ano: "Quinta • 18h (~18h30)", local: "Cenáculo / Monte Sião", lat: 31.7717, lng: 35.2289, resumo: "Logo após o pôr do sol, Jesus se reúne com os discípulos no segundo andar da casa (associada na tradição à casa de Maria, mãe de Marcos) para a preparação da Páscoa e a Ceia do Senhor." },
        { ano: "Quinta • 19h", local: "Cenáculo (Monte Sião)", lat: 31.7718, lng: 35.2291, resumo: "Jesus lava os pés dos discípulos, em um gesto de humildade reservado aos servos, institui a Eucaristia e inicia a refeição pascal com pão ázimo e vinho." },
        { ano: "Quinta • 20h", local: "Cenáculo (Monte Sião)", lat: 31.7716, lng: 35.2288, resumo: "Jesus profere sua mensagem de despedida na Última Ceia (\"Deixo-vos a paz...\") e conclui a instituição da Eucaristia." },
        { ano: "Quinta • 21h às 22h", local: "Vale do Cedrom → Jardim do Getsêmani", lat: 31.7794, lng: 35.2400, resumo: "Jesus cruza o Vale do Cedrom até o Getsêmani (\"prensa de azeite\"), onde entra em profunda angústia e agonia em oração, chegando a suar sangue. (Um relato observa que a ceia pode ter ido até ~23h–23h30.)" },
        { ano: "Quinta • 23h", local: "Jardim do Getsêmani", lat: 31.7792, lng: 35.2398, resumo: "Judas se aproxima e trai Jesus com um beijo, dando início à prisão." },
        { ano: "Sexta • 00h", local: "Jardim do Getsêmani", lat: 31.7790, lng: 35.2395, resumo: "Jesus é preso e os discípulos fogem, abandonando-o." },
        { ano: "Sexta • 01h", local: "Casa de Anás", lat: 31.7735, lng: 35.2292, resumo: "Jesus é conduzido amarrado para um interrogatório preliminar diante de Anás, ex-sumo sacerdote e sogro de Caifás." },
        { ano: "Sexta • 02h", local: "Casa do Sumo Sacerdote Caifás", lat: 31.7731, lng: 35.2300, resumo: "Jesus é levado à casa de Caifás (São Pedro em Gallicantu, na encosta do Monte Sião), onde estavam reunidos os escribas e os anciãos." },
        { ano: "Sexta • 03h", local: "Pátio da Casa de Caifás", lat: 31.7730, lng: 35.2303, resumo: "Pedro nega Jesus três vezes antes de o galo cantar (ou do toque das trombetas do templo ao amanhecer)." },
        { ano: "Sexta • 04h às 05h", local: "Sinédrio (Jerusalém)", lat: 31.7775, lng: 35.2345, resumo: "Ao clarear do dia, a assembleia do Sinédrio interroga Jesus, os guardas zombam dele e o conselho o entrega à morte." },
        { ano: "Sexta • 05h às 06h", local: "Pretório / Fortaleza Antônia (Pilatos)", lat: 31.7804, lng: 35.2356, resumo: "Com os primeiros raios de sol (~5h30–6h), Jesus é levado diante do governador romano Pôncio Pilatos para o julgamento civil." },
        { ano: "Sexta • 06h às 07h", local: "Palácio de Herodes Antipas", lat: 31.7760, lng: 35.2284, resumo: "Pilatos envia Jesus a Herodes, que o trata com desprezo, veste-o com um manto aparatoso para zombar dele e o devolve a Pilatos." },
        { ano: "Sexta • 08h", local: "Diante de Pôncio Pilatos (Fortaleza Antônia)", lat: 31.7803, lng: 35.2359, resumo: "Devolvido a Pilatos, Jesus é flagelado (açoitado); Pilatos cede à multidão, solta Barrabás e entrega Jesus para ser crucificado." },
        { ano: "Sexta • 09h às 11h", local: "Via Dolorosa (Flagelação → Gólgota)", lat: 31.7795, lng: 35.2325, resumo: "Jesus recebe a coroa de espinhos, é condenado e carrega a cruz pela Via Dolorosa (~1 km pelas ruas de Jerusalém), caindo e sendo ajudado por Simão Cirineu até o Gólgota." },
        { ano: "Sexta • 12h às 13h", local: "Gólgota / Calvário", lat: 31.7785, lng: 35.2296, resumo: "Jesus é despojado de suas vestes e crucificado entre dois criminosos, perdoando o bom ladrão. Por volta do meio-dia (sexta hora), o céu escurece por três horas." },
        { ano: "Sexta • 14h", local: "Gólgota / Calvário", lat: 31.7786, lng: 35.2297, resumo: "Na cruz, Jesus entrega sua mãe Maria ao cuidado do discípulo amado (João)." },
        { ano: "Sexta • 15h (hora nona)", local: "Gólgota / Calvário", lat: 31.7785, lng: 35.2295, resumo: "Jesus diz \"Tenho sede\", clama \"Está consumado\" e \"Pai, nas tuas mãos entrego o meu espírito\", morrendo; o véu do templo se rasga." },
        { ano: "Sexta • 15h às 16h", local: "Gólgota / Calvário", lat: 31.7784, lng: 35.2297, resumo: "O corpo de Jesus é transpassado por uma lança, e o centurião reconhece que ele era justo." },
        { ano: "Sexta • 16h às 17h", local: "Gólgota / Calvário", lat: 31.7785, lng: 35.2298, resumo: "Jesus é descido da cruz e entregue nos braços de Maria." },
        { ano: "Sexta • 17h às 18h", local: "Santo Sepulcro (Túmulo novo)", lat: 31.7784, lng: 35.2294, resumo: "Antes do pôr do sol (início do Shabat, ~18h30), José de Arimateia e Nicodemos envolvem o corpo em lençóis de linho com mirra e aloés e o depositam em um túmulo novo escavado na rocha. (As fontes citam o Santo Sepulcro e o Jardim do Túmulo.)" }
      ]
    }
  ]
};
