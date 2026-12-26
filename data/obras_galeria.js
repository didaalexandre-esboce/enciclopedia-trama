// Galeria de Obras, Pinturas e Imagens Históricas por personagem, carta ou cidade
window.OBRAS_GALERIA = {
  jose_nazare: [
    {
      src: "./assets/obras/murillo_sagrada_familia.jpg",
      titulo: "A Sagrada Família com o Passarinho",
      artista: "Bartolomé Esteban Murillo (c. 1650)",
      local: "Museo del Prado, Madri"
    }
  ],
  maria_nazare: [
    {
      src: "./assets/obras/murillo_sagrada_familia.jpg",
      titulo: "A Sagrada Família com o Passarinho",
      artista: "Bartolomé Esteban Murillo (c. 1650)",
      local: "Museo del Prado, Madri"
    }
  ],
  inacio: [
    {
      src: "./assets/obras/lotto_inacio_madonna.jpg",
      titulo: "Madonna com o Menino entre Santo Inácio e Santo Onofre",
      artista: "Lorenzo Lotto (1508)",
      local: "Galleria Borghese, Roma"
    },
    {
      src: "./assets/obras/ghezzi_inacio_martirio.jpg",
      titulo: "O Martírio de Santo Inácio de Antioquia",
      artista: "Pier Leone Ghezzi (séc. XVIII)",
      local: "Basílica de São Clemente, Roma"
    },
    {
      src: "./assets/obras/menologio_inacio.jpg",
      titulo: "Martírio de Santo Inácio entre os leões",
      artista: "Iluminura do Menológio de Basílio II (c. 985–1000)",
      local: "Biblioteca Apostólica Vaticana"
    }
  ]
};

// Notas verificadas de curadoria (exibidas para TODOS os visitantes)
window.NOTAS_CURADORIA = {
  tertuliano: [
    {
      autor: "Dida Trama (verificada)",
      data: "Documentário — YouTube",
      texto: "Sobre 'O Pastor de Hermas': Tertuliano (enquanto ainda era católico) reclamou que alguns cristãos passaram a se sentar após a oração só porque Hermas faz isso no livro — questionando: 'Devemos observar isso como ato de reverência? Claro que não!'. Um retrato curioso de como, já no séc. II, havia quem copiasse gestos de autores populares como regra (bem parecido com o que acontece hoje na internet)."
    }
  ],
  hermas: [
    {
      autor: "Dida Trama (verificada)",
      data: "Documentário — YouTube",
      texto: "O livro 'O Pastor de Hermas' chegou a aparecer no final do Códice Sinaítico (séc. IV) ao lado da Epístola de Barnabé. O historiador Eusébio resumiu bem: foi contestado por alguns (e não entrou no cânon bíblico), mas era considerado útil e lido publicamente em várias igrejas para instrução inicial na fé."
    }
  ]
};

// Links verificados (YouTube / Wikipédia) exibidos na coluna direita (estilo Google Maps)
window.LINKS_REFERENCIA = {
  tertuliano: [
    { tipo: "youtube", label: "▶ Documentário sobre os primeiros Padres e o Pastor de Hermas", url: "https://www.youtube.com/watch?v=Qa3LdiyiaHo" },
    { tipo: "wiki", label: "📖 Wikipédia — Tertuliano", url: "https://pt.wikipedia.org/wiki/Tertuliano" }
  ],
  hermas: [
    { tipo: "youtube", label: "▶ Documentário sobre os primeiros Padres e o Pastor de Hermas", url: "https://www.youtube.com/watch?v=Qa3LdiyiaHo" },
    { tipo: "wiki", label: "📖 Wikipédia — Pastor de Hermas", url: "https://pt.wikipedia.org/wiki/Pastor_de_Hermas" }
  ],
  flavio_josefo: [
    { tipo: "wiki", label: "📖 Wikipédia — Flávio Josefo", url: "https://pt.wikipedia.org/wiki/Fl%C3%A1vio_Josefo" }
  ],
  eusebio: [
    { tipo: "wiki", label: "📖 Wikipédia — Eusébio de Cesareia", url: "https://pt.wikipedia.org/wiki/Eus%C3%A9bio_de_Cesareia" }
  ]
};

// Frases / Ditados exibidos discretamente na faixa superior do app
window.DITOS_TOPO = [
  { texto: "Só é possível termos hoje uma Bíblia porque temos uma Igreja com autoridade.", autor: "Dida Trama" },
  { texto: "Onde aparece o bispo, aí esteja a multidão, do mesmo modo que onde está Jesus Cristo, aí está a Igreja Católica.", autor: "Santo Inácio de Antioquia" },
  { texto: "Não sigo outro primado senão o de Cristo; por isso estou unido em comunhão com a Cátedra de Pedro.", autor: "São Jerônimo, Carta 15" },
  { texto: "Não pode ter Deus como Pai quem não tem a Igreja como Mãe.", autor: "São Cipriano de Cartago" }
];
