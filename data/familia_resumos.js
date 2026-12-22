// Resumos e trajetos da Família de Jesus (mesmo padrão dos apóstolos, baseado nas fontes Wiki/tradição)
window.FAMILIA_EXTRA_PERSONAGENS = [
  {
    id: "santa_ana",
    nome: "Santa Ana",
    titulo: "Mãe de Maria e Avó Materna de Jesus",
    elo: "0-familiares",
    ordemFamilia: 4,
    categoria: "Familiar",
    status: "estudado",
    anoInicio: -30,
    anoFim: 10,
    cidade: "Jerusalém / Séforis (Israel)",
    lat: 32.7536,
    lng: 35.2819,
    mestreId: null,
    discipulosIds: ["maria_nazare"],
    resumoLeigo: "Segundo a tradição do Protoevangelho de Tiago, Ana era esposa de São Joaquim e mãe da Virgem Maria. É venerada como exemplo de fé perseverante e avó materna de Jesus."
  },
  {
    id: "sao_joaquim",
    nome: "São Joaquim",
    titulo: "Pai de Maria e Avô Materno de Jesus",
    elo: "0-familiares",
    ordemFamilia: 5,
    categoria: "Familiar",
    status: "estudado",
    anoInicio: -35,
    anoFim: 10,
    cidade: "Jerusalém / Séforis (Israel)",
    lat: 32.7500,
    lng: 35.2850,
    mestreId: null,
    discipulosIds: ["maria_nazare"],
    resumoLeigo: "Segundo a tradição antiga (Protoevangelho de Tiago), Joaquim era marido de Santa Ana e pai de Maria. Conhecido pela piedade e entrega a Deus na espera pelo nascimento da filha."
  },
  {
    id: "santa_isabel",
    nome: "Santa Isabel",
    titulo: "Prima de Maria e Mãe de João Batista",
    elo: "0-familiares",
    ordemFamilia: 6,
    categoria: "Familiar",
    status: "estudado",
    anoInicio: -30,
    anoFim: 10,
    cidade: "Ein Karem (Jerusalém)",
    lat: 31.7681,
    lng: 35.1628,
    mestreId: null,
    discipulosIds: ["joao_batista"],
    resumoLeigo: "Esposa do sacerdote Zacarias e parente de Maria. No Evangelho de Lucas, reconhece Jesus no ventre de Maria durante a Visitação e dá à luz São João Batista em idade avançada."
  }
];

window.FAMILIA_PDF = {
  maria_nazare: {
    periodoAproximado: "Nascida por volta de 18–16 a.C. na Galileia/Judeia. Esteve ao lado de Jesus durante todo o ministério e viveu após a ressurreição até cerca de 45–50 d.C.",
    ondeEstavaCrucificacao: "Estava aos pés da cruz em Jerusalém, onde Jesus a confiou oficialmente aos cuidados do apóstolo João.",
    missaoEMorteResumo: "Após a ressurreição e Pentecostes, permaneceu com a primeira comunidade em Jerusalém. Segundo a tradição antiga, foi levada por São João para Éfeso (atual Turquia), onde passou seus últimos anos.",
    resumoHistoria: "Mãe de Jesus e figura central da memória familiar cristã. Relatos da infância de Jesus — como o nascimento em Belém e o episódio aos 12 anos no Templo — são atribuídos pela tradição à preservação feita por Maria e transmitida aos evangelistas.",
    morteOnde: "As duas grandes tradições antigas apontam Jerusalém (Monte Sião / Dormição) ou Éfeso (Turquia, na casa junto a São João).",
    morteComo: "Na tradição católica, é celebrada na Assunção (término de sua vida terrena e elevação em corpo e alma); na tradição oriental fala-se em Dormição de Maria."
  },
  jose_nazare: {
    periodoAproximado: "Nascido no século I a.C. (possivelmente em Belém ou Nazaré). Viveu até antes do início do ministério público de Jesus (por volta de 27 d.C.).",
    ondeEstavaCrucificacao: "Os Evangelhos não o mencionam durante a vida pública nem na crucificação; a tradição indica que já havia falecido anos antes, em Nazaré.",
    missaoEMorteResumo: "Protegeu Maria e Jesus no nascimento em Belém, conduziu a fuga para o Egito contra Herodes e estabeleceu a família em Nazaré, onde trabalhou como carpinteiro/artesão (tekton).",
    resumoHistoria: "Esposo de Maria e pai adotivo de Jesus, da linhagem de Davi. Homem justo e silencioso nos Evangelhos, guiou a Sagrada Família com obediência e coragem nos momentos de maior perigo.",
    morteOnde: "Em Nazaré (Galileia), segundo a tradição cristã.",
    morteComo: "Morte natural e serena antes da vida pública de Jesus, tradicionalmente acompanhado por Maria e Jesus (por isso é padroeiro da boa morte)."
  },
  joao_batista: {
    periodoAproximado: "Nascido cerca de seis meses antes de Jesus (~5–4 a.C.) em Ein Karem (Judeia). Seu ministério público ocorreu por volta de 26–29 d.C.",
    ondeEstavaCrucificacao: "Já havia sido martirizado antes da crucificação de Jesus, preso e executado por ordem de Herodes Antipas.",
    missaoEMorteResumo: "Viveu no deserto da Judeia pregando arrependimento e batizando no Rio Jordão. Batizou Jesus e apontou-o como o \"Cordeiro de Deus\".",
    resumoHistoria: "Filho de Zacarias e Santa Isabel, primo de Jesus e último grande profeta antes da missão de Cristo. Vários primeiros discípulos de Jesus (como André e João) vieram antes de seguir João Batista.",
    morteOnde: "Na fortaleza de Maqueronte (atual Jordânia), junto ao Mar Morto.",
    morteComo: "Preso por denunciar o casamento ilegítimo de Herodes Antipas com Herodíades, foi decapitado na prisão durante um banquete do tetrarca."
  },
  lazaro: {
    periodoAproximado: "Contemporâneo de Jesus no século I d.C., natural de Betânia (próximo a Jerusalém). Viveu várias décadas após a ressurreição de Jesus.",
    ondeEstavaCrucificacao: "Estava em Betânia/Jerusalém; após Jesus tê-lo ressuscitado, líderes religiosos chegaram a planejar matá-lo também por causa do testemunho vivo.",
    missaoEMorteResumo: "Segundo a tradição oriental, tornou-se bispo em Kition (Chipre); segundo a tradição ocidental provençal, foi expulso da Judeia com Marta e Maria e chegou a Marselha (França).",
    resumoHistoria: "Irmão de Marta e Maria de Betânia e grande amigo pessoal de Jesus. Sua ressurreição foi um dos sinais decisivos que precipitaram a perseguição final contra Jesus.",
    morteOnde: "Duas tradições antigas: Chipre (Kition/Larnaca) ou Marselha (França).",
    morteComo: "Segundo as tradições, morreu de causas naturais (no Chipre) ou como bispo/mártir (na tradição da Provença)."
  },
  santa_ana: {
    periodoAproximado: "Século I a.C. (geração dos pais de Maria). Informações históricas diretas são escassas; os detalhes vêm principalmente do Protoevangelho de Tiago (séc. II).",
    ondeEstavaCrucificacao: "Não é citada nos Evangelhos canônicos durante o ministério ou a paixão de Jesus; a tradição situa seu falecimento antes da vida pública.",
    missaoEMorteResumo: "Criou Maria em Nazaré/Jerusalém e, segundo a tradição antiga, a consagrou ao serviço do Templo desde jovem.",
    resumoHistoria: "Esposa de São Joaquim e mãe da Virgem Maria. Na tradição cristã, representa a continuidade das promessas bíblicas dentro da família que acolheu Jesus.",
    morteOnde: "Segundo a tradição, na região de Jerusalém ou Séforis (Galileia).",
    morteComo: "Morte natural em idade avançada."
  },
  sao_joaquim: {
    periodoAproximado: "Século I a.C. (geração dos pais de Maria). Conhecido por meio da tradição antiga registrada no Protoevangelho de Tiago (séc. II).",
    ondeEstavaCrucificacao: "Não aparece nos Evangelhos; a tradição situa sua morte antes do ministério público de Jesus.",
    missaoEMorteResumo: "Membro piedoso da tradição judaica da Galileia/Judeia, pai de Maria ao lado de Santa Ana.",
    resumoHistoria: "Pai de Maria e avô materno de Jesus. Na narrativa tradicional, retirou-se em oração ao deserto antes do anúncio do nascimento de Maria.",
    morteOnde: "Segundo a tradição, em Jerusalém ou Nazaré.",
    morteComo: "Morte natural em idade avançada."
  },
  santa_isabel: {
    periodoAproximado: "Século I a.C. – início do século I d.C. Parente próxima de Maria e esposa do sacerdote Zacarias.",
    ondeEstavaCrucificacao: "Não é citada na época da crucificação; a tradição indica que já havia falecido anos antes, em idade avançada.",
    missaoEMorteResumo: "Viveu nas montanhas da Judeia (Ein Karem), onde recebeu Maria durante a Visitação e criou São João Batista.",
    resumoHistoria: "Descendente da linhagem sacerdotal de Aarão. Em Lucas 1, é a primeira pessoa a proclamar Maria \"bendita entre as mulheres\" e a reconhecer Jesus como seu Senhor.",
    morteOnde: "Na região montanhosa da Judeia (Ein Karem), segundo a tradição.",
    morteComo: "Morte natural em idade avançada."
  }
};
