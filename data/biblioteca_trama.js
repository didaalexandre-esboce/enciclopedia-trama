// Biblioteca Trama — Piloto Modular de Livros Históricos em Domínio Público
// Estrutura pronta para expansão contínua (baseada em Early Christian Writings & traduções clássicas em domínio público)
window.BIBLIOTECA_TRAMA = {
  titulo: "Biblioteca Trama",
  subtitulo: "Estante viva de textos históricos do cristianismo primitivo e relatos da Antiguidade em domínio público — para folhear aqui dentro ou baixar para levar para casa.",
  creditos: "Acervo de estudo em Domínio Público organizado pela Enciclopédia Trama. Referência bibliográfica principal: Early Christian Writings (organizado por Peter Kirby) e coleções clássicas em domínio público (Ante-Nicene Fathers — Roberts & Donaldson). Os textos antigos pertencem ao patrimônio livre da humanidade e podem ser lidos, baixados e compartilhados livremente.",
  prateleiras: [
    {
      id: "pais-apostolicos",
      placa: "Pais Apostólicos",
      subtitulo: "Escritos dos discípulos diretos dos apóstolos e das primeiras comunidades (séc. I–II)"
    },
    {
      id: "primeiros-padres",
      placa: "Primeiros Padres & Apologistas",
      subtitulo: "Defesas da fé cristã diante do Império Romano e dos filósofos (séc. II)"
    },
    {
      id: "historiadores",
      placa: "Historiadores & Relatos da Época",
      subtitulo: "Testemunhos de historiadores e governadores romanos sobre Jesus e os primeiros cristãos"
    },
    {
      id: "textos-antigos",
      placa: "Textos Antigos & Descobertas",
      subtitulo: "Coleções de ditos e manuscritos preservados nas areias do Egito"
    }
  ],
  livros: [
    {
      id: "didaque",
      prateleira: "pais-apostolicos",
      titulo: "Didaquê — O Ensino dos Doze Apóstolos",
      tituloLombada: "Didaquê",
      autor: "Comunidade Apostólica Primitiva",
      ano: "~70–100 d.C.",
      origem: "Síria / Palestina",
      cor: "#6e2c2c",
      altura: "media",
      espessura: "fino",
      fonteNome: "Early Christian Writings — Didache",
      fonteUrl: "https://earlychristianwritings.com/didache.html",
      resumo: "O mais antigo manual catequético e litúrgico cristão conhecido fora do Novo Testamento. Apresenta o ensino dos 'Dois Caminhos' (Vida e Morte), instruções sobre o batismo, o jejum, a oração do Pai-Nosso e a celebração da Eucaristia.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "A Didaquê (em grego: 'Ensino') é um dos documentos mais preciosos do século I. Redescoberta em 1873 pelo metropolita Filoteu Briênio em um manuscrito de Constantinopla, ela nos permite enxergar como viviam, oravam e celebravam as comunidades cristãs ainda na geração dos apóstolos.",
            "Seu título completo no manuscrito antigo é: 'O Ensino do Senhor às Nações pelos Doze Apóstolos'. O texto divide-se em duas grandes partes: um código moral chamado 'Os Dois Caminhos' e um guia prático para o batismo, a oração, a Eucaristia e a acolhida de viajantes e profetas."
          ]
        },
        {
          titulo: "Cap. 1 — Os Dois Caminhos: O Caminho da Vida",
          texto: [
            "Há dois caminhos: um da vida e outro da morte; e grande é a diferença entre os dois caminhos.",
            "O caminho da vida é este: primeiro, amarás a Deus que te criou; segundo, ao teu próximo como a ti mesmo; e tudo aquilo que não queres que façam a ti, também tu não faças ao outro.",
            "O ensinamento destas palavras é este: abençoai os que vos amaldiçoam, orai pelos vossos inimigos e jejuai pelos que vos perseguem. Pois que graça tereis se amardes apenas os que vos amam? Não fazem o mesmo também os pagãos? Vós, porém, amai os que vos odeiam, e não tereis inimigo."
          ]
        },
        {
          titulo: "Cap. 7 e 8 — Sobre o Batismo e a Oração",
          texto: [
            "Quanto ao batismo, batizai assim: depois de terdes ensinado tudo o que precede, batizai em nome do Pai, e do Filho, e do Espírito Santo, em água corrente. Se não tiveres água corrente, batiza em outra água; se não puderes em água fria, faze-o em água morna. Se não tiveres nem uma nem outra, derrama água três vezes sobre a cabeça em nome do Pai, do Filho e do Espírito Santo.",
            "Não oreis como os hipócritas, mas como o Senhor ordenou no seu Evangelho; orai assim: Pai nosso que estás no céu, santificado seja o teu nome; venha o teu reino; seja feita a tua vontade, assim na terra como no céu; o pão nosso de cada dia nos dá hoje; e perdoa-nos a nossa dívida, assim como nós perdoamos aos nossos devedores; e não nos deixes cair em tentação, mas livra-nos do mal. Orai assim três vezes ao dia."
          ]
        },
        {
          titulo: "Cap. 9 e 10 — A Oração da Eucaristia",
          texto: [
            "Quanto à Eucaristia (ação de graças), dai graças assim. Primeiro, pelo cálice: 'Nós te damos graças, Pai nosso, pela santa vinha de Davi, teu servo, que nos deste a conhecer por Jesus, teu servo. A ti seja a glória pelos séculos.'",
            "Depois, pelo pão partido: 'Nós te damos graças, Pai nosso, pela vida e pelo conhecimento que nos revelaste por Jesus, teu servo. Assim como este pão partido estava disperso sobre as colinas e, reunido, tornou-se um só, assim seja reunida a tua Igreja dos confins da terra no teu reino.'",
            "No dia do Senhor, reuni-vos, parti o pão e dai graças, confessando primeiro os vossos pecados, para que o vosso sacrifício seja puro."
          ]
        }
      ]
    },
    {
      id: "1-clemente",
      prateleira: "pais-apostolicos",
      titulo: "1ª Carta de Clemente aos Coríntios",
      tituloLombada: "1ª Clemente",
      autor: "Clemente de Roma",
      ano: "~96 d.C.",
      origem: "Roma → Corinto",
      cor: "#243b55",
      altura: "alta",
      espessura: "grosso",
      fonteNome: "Early Christian Writings — 1 Clement",
      fonteUrl: "https://earlychristianwritings.com/1clement.html",
      resumo: "Escrita pela Igreja de Roma (atribuída ao bispo Clemente) à Igreja de Corinto no final do século I. É o documento cristão mais antigo fora do Novo Testamento com datação firme, tratando da unidade, da humildade, do martírio de Pedro e Paulo e da sucessão apostólica.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "Escrita por volta do ano 96 d.C., logo após as perseguições sob o imperador Domiciano, a Primeira Carta de Clemente é uma mensagem fraterna da comunidade cristã de Roma dirigida à comunidade de Corinto, onde jovens haviam deposto os presbíteros legítimos.",
            "Clemente, citado por Ireneu de Lyon como o terceiro sucessor de Pedro em Roma e contemporâneo dos apóstolos, escreve com tom pastoral e sereno, citando abundantemente as Escrituras e preservando o testemunho mais antigo sobre o martírio de Pedro e Paulo em Roma."
          ]
        },
        {
          titulo: "Cap. 1 — Saudação de Roma a Corinto",
          texto: [
            "A Igreja de Deus que peregrina em Roma à Igreja de Deus que peregrina em Corinto, aos chamados e santificados pela vontade de Deus por meio de nosso Senhor Jesus Cristo: graça e paz vos sejam multiplicadas da parte de Deus todo-poderoso.",
            "Por causa das repentinas e sucessivas calamidades e contratempos que se abateram sobre nós, irmãos, reconhecemos que tardamos um pouco em dar atenção às questões que surgiram entre vós, amados — especialmente àquela revolta detestável e ímpia, alheia aos eleitos de Deus, que algumas pessoas temerárias e arrogantes acenderam a tal ponto que o vosso nome venerável, outrora amado por todos, sofreu grave descrédito."
          ]
        },
        {
          titulo: "Cap. 5 — O Testemunho de Pedro e Paulo",
          texto: [
            "Deixando os exemplos antigos, passemos aos atletas mais próximos de nós; tomemos os nobres exemplos da nossa própria geração. Por inveja e ciúme, as maiores e mais justas colunas da Igreja foram perseguidas e lutaram até a morte.",
            "Coloquemos diante dos nossos olhos os bons apóstolos. Pedro, por causa de uma inveja injusta, suportou não apenas uma ou duas, mas muitas provações e, tendo dado assim o seu testemunho, partiu para o lugar de glória que lhe era devido.",
            "Por inveja e discórdia, Paulo mostrou o prêmio da perseverança: sete vezes acorrentado, exilado, apedrejado, feito arauto tanto no Oriente quanto no Ocidente, recebeu a nobre fama da sua fé; tendo ensinado a justiça ao mundo inteiro e chegado até os confins do Ocidente, deu testemunho diante dos governantes e assim deixou este mundo, tornando-se o maior exemplo de paciência."
          ]
        },
        {
          titulo: "Cap. 42 e 44 — A Ordem e a Sucessão Apostólica",
          texto: [
            "Os apóstolos receberam o Evangelho para nós da parte do Senhor Jesus Cristo; Jesus Cristo foi enviado por Deus. Assim, Cristo vem de Deus, e os apóstolos vêm de Cristo: ambas as coisas aconteceram ordenadamente segundo a vontade de Deus.",
            "Pregando, pois, pelos campos e cidades, constituíram as suas primícias, depois de prová-las pelo Espírito, como bispos e diáconos dos futuros fiéis.",
            "Nossos apóstolos souberam também, por meio de nosso Senhor Jesus Cristo, que haveria disputa quanto ao cargo do episcopado. Por esta razão, tendo pleno conhecimento prévio, estabeleceram os já mencionados e deram em seguida uma norma para que, quando estes falecessem, outros homens aprovados lhes sucedessem no ministério."
          ]
        }
      ]
    },
    {
      id: "inacio-romanos",
      prateleira: "pais-apostolicos",
      titulo: "Carta de Inácio de Antioquia aos Romanos",
      tituloLombada: "Inácio · Romanos",
      autor: "Santo Inácio de Antioquia",
      ano: "~110 d.C.",
      origem: "Esmirna → Roma",
      cor: "#7c5329",
      altura: "media",
      espessura: "medio",
      fonteNome: "Early Christian Writings — Ignatius to the Romans",
      fonteUrl: "https://earlychristianwritings.com/ignatius.html",
      resumo: "Escrita enquanto Inácio, bispo de Antioquia, era conduzido acorrentado até Roma para o martírio no Coliseu. Uma das cartas mais intensas da Antiguidade cristã, repleta de coragem espiritual e respeito pela Igreja de Roma.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "Por volta do ano 110 d.C., sob o imperador Trajano, Inácio — bispo de Antioquia na Síria — foi preso e escoltado por dez soldados romanos (a quem ele chama de 'dez leopardos') numa longa viagem por terra e mar até Roma.",
            "Durante a viagem, escreveu sete cartas às comunidades da Ásia Menor e a Roma. Na carta aos Romanos, ele suplica aos cristãos da capital que não usem sua influência para impedir o seu martírio."
          ]
        },
        {
          titulo: "Prólogo — Saudação à Igreja que Preside na Caridade",
          texto: [
            "Inácio, chamado também Teóforo ('portador de Deus'), à Igreja que alcançou misericórdia pela magnificência do Pai Altíssimo e de Jesus Cristo, seu único Filho; amada e iluminada pela vontade daquele que quis todas as coisas que existem; a qual também preside na região dos romanos, digna de Deus, digna de honra, digna de louvor e que preside na caridade.",
            "Há muito tempo peço a Deus ser julgado digno de contemplar os vossos rostos dignos de Deus. Pois, acorrentado em Cristo Jesus, espero saudar-vos, se for da vontade divina que eu chegue até o fim."
          ]
        },
        {
          titulo: "Cap. 4 — Trigo de Deus",
          texto: [
            "Escrevo a todas as Igrejas e a todas recomendo que morro de boa vontade por Deus, contanto que vós não me impeçais. Suplico-vos: não tenhais para comigo uma benevolência inoportuna. Deixai-me ser pasto das feras, pelas quais me é dado alcançar a Deus.",
            "Sou trigo de Deus, e sou moído pelos dentes das feras, para ser encontrado pão puro de Cristo. Rogai a Cristo por mim, para que por meio desses instrumentos eu seja encontrado sacrifício para Deus.",
            "Não vos dou ordens como Pedro e Paulo: eles eram apóstolos, eu sou um condenado; eles eram livres, eu até agora sou um escravo. Mas, se sofrer, serei liberto de Jesus Cristo e nele ressuscitarei livre."
          ]
        }
      ]
    },
    {
      id: "policarpo-filipenses",
      prateleira: "pais-apostolicos",
      titulo: "Carta de Policarpo aos Filipenses",
      tituloLombada: "Policarpo",
      autor: "São Policarpo de Esmirna",
      ano: "~115 d.C.",
      origem: "Esmirna → Filipos",
      cor: "#2e4a38",
      altura: "baixa",
      espessura: "fino",
      fonteNome: "Early Christian Writings — Polycarp",
      fonteUrl: "https://earlychristianwritings.com/polycarp.html",
      resumo: "Policarpo, discípulo direto do apóstolo João e mestre de Ireneu de Lyon, escreve aos cristãos de Filipos logo após a passagem de Inácio. Destaca-se pela quantidade de citações dos Evangelhos e das cartas de Paulo.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "Policarpo, bispo de Esmirna (atual Izmir, Turquia), representa uma ponte viva entre o tempo dos apóstolos e o século II. Segundo seu discípulo Ireneu, Policarpo conviveu com o apóstolo João e com outros que haviam visto o Senhor.",
            "Nesta carta breve e serena dirigida à comunidade de Filipos (a mesma para a qual Paulo escrevera décadas antes), Policarpo exorta à firmeza na fé, à honestidade e ao cuidado com os pobres e viúvas."
          ]
        },
        {
          titulo: "Cap. 1 a 3 — A Memória do Apóstolo Paulo",
          texto: [
            "Policarpo e os presbíteros que estão com ele à Igreja de Deus que peregrina em Filipos: misericórdia e paz vos sejam multiplicadas da parte de Deus todo-poderoso e de Jesus Cristo, nosso Salvador.",
            "Nem eu nem qualquer outro semelhante a mim pode alcançar a sabedoria do bem-aventurado e glorioso Paulo, que, estando entre vós, ensinou com exatidão e firmeza a palavra da verdade diante dos homens daquele tempo; e que, ausente, vos escreveu cartas nas quais, se atentamente mergulhardes, podereis ser edificados na fé que vos foi entregue."
          ]
        },
        {
          titulo: "Cap. 13 — As Cartas de Inácio",
          texto: [
            "Tanto vós quanto Inácio me escrevestes pedindo que, se alguém fosse à Síria, levasse também as vossas cartas; o que farei assim que tiver ocasião oportuna, seja eu mesmo, seja alguém que enviarei em nosso nome.",
            "As cartas de Inácio que nos foram enviadas por ele, bem como todas as outras que temos conosco, nós vo-las remetemos conforme pedistes; elas seguem anexadas a esta carta e delas podereis tirar grande proveito, pois contêm fé, paciência e toda edificação que diz respeito ao nosso Senhor."
          ]
        }
      ]
    },
    {
      id: "justino-apologia",
      prateleira: "primeiros-padres",
      titulo: "Primeira Apologia (Seleção sobre a Vida Cristã)",
      tituloLombada: "Justino Mártir",
      autor: "São Justino Mártir",
      ano: "~155 d.C.",
      origem: "Roma (dirigida ao Imperador Antonino Pio)",
      cor: "#4a4a3a",
      altura: "alta",
      espessura: "grosso",
      fonteNome: "Early Christian Writings — First Apology of Justin",
      fonteUrl: "https://earlychristianwritings.com/justin.html",
      resumo: "Filósofo convertido ao cristianismo, Justino escreve diretamente ao imperador romano Antonino Pio explicando quem são os cristãos, desmentindo calúnias e deixando a descrição mais detalhada da missa/reunião dominical do século II.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "Nascido na Samaria (Flávia Neápolis), Justino buscou a verdade nas escolas filosóficas gregas — estoicismo, aristotelismo, pitagorismo e platonismo — até conhecer o cristianismo por volta do ano 130 d.C.",
            "Em Roma, abriu uma escola de filosofia cristã e redigiu sua Primeira Apologia por volta de 155 d.C., pedindo ao imperador Antonino Pio que os cristãos fossem julgados pelas suas ações, e não apenas pelo nome que carregavam."
          ]
        },
        {
          titulo: "Cap. 14 — A Transformação dos Costumes",
          texto: [
            "Nós, que outrora nos comprazíamos na imoralidade, agora abraçamos somente a castidade; nós, que recorríamos às artes mágicas, agora nos consagramos ao Deus bom e não gerado; nós, que amávamos acima de tudo os caminhos da riqueza e dos bens, agora colocamos em comum o que temos e partilhamos com todo aquele que passa necessidade.",
            "Nós, que nos odiávamos e matávamos uns aos outros e não convivíamos com pessoas de outra tribo por causa dos costumes, agora, depois da vinda de Cristo, vivemos juntos, oramos pelos nossos inimigos e procuramos persuadir aqueles que nos odeiam injustamente."
          ]
        },
        {
          titulo: "Cap. 67 — Como os Cristãos se Reúnem no Domingo",
          texto: [
            "No dia chamado do Sol (domingo), todos os que habitam nas cidades ou nos campos reúnem-se em um mesmo lugar. Leem-se as memórias dos apóstolos ou os escritos dos profetas, enquanto o tempo o permite. Quando o leitor termina, aquele que preside faz uma exortação de viva voz, convidando à imitação daqueles belos ensinamentos.",
            "Em seguida, levantamo-nos todos juntos e elevamos preces; e, terminada a oração, trazem-se pão, vinho e água, e o presidente eleva orações e ações de graças conforme a sua capacidade, e o povo responde com alegria: 'Amém'.",
            "Os que possuem bens e desejam, dão livremente cada um o que lhe parece bem; o que se recolhe é depositado junto ao presidente, e ele socorre os órfãos, as viúvas, os doentes, os presos e os estrangeiros de passagem."
          ]
        }
      ]
    },
    {
      id: "flavio-josefo",
      prateleira: "historiadores",
      titulo: "Antiguidades Judaicas — Testemunhos sobre Jesus e João",
      tituloLombada: "Flávio Josefo",
      autor: "Flávio Josefo (Historiador Judeu-Romano)",
      ano: "~93–94 d.C.",
      origem: "Roma",
      cor: "#5e4332",
      altura: "alta",
      espessura: "medio",
      fonteNome: "Early Christian Writings — Josephus",
      fonteUrl: "https://earlychristianwritings.com/josephus.html",
      resumo: "Os célebres trechos do historiador judeu Flávio Josefo (século I) mencionando João Batista, Tiago ('irmão de Jesus, chamado Cristo') e o famoso Testimonium Flavianum — fontes externas fundamentais para a história do século I.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "Flávio Josefo (37–c. 100 d.C.) foi um sacerdote judeu, comandante na Galileia e posteriormente historiador em Roma sob os imperadores Flávios. Sua obra monumental 'Antiguidades Judaicas', concluída por volta de 93–94 d.C., narra a história do povo judeu para o público greco-romano.",
            "Nela aparecem três passagens célebres que citam figuras centrais do Novo Testamento: João Batista (Livro 18), Jesus de Nazaré (Livro 18 — o chamado Testimonium Flavianum, muito debatido quanto a retoques posteriores de copistas) e Tiago, irmão de Jesus (Livro 20, amplamente aceito como autêntico pela historiografia)."
          ]
        },
        {
          titulo: "Livro 18, 5.2 — Sobre João Batista",
          texto: [
            "Alguns judeus pensavam que a destruição do exército de Herodes viera da parte de Deus, como justo castigo pelo que ele fizera a João, chamado Batista. Pois Herodes o mandara matar, embora fosse um homem bom, que exortava os judeus a praticarem a virtude — justiça uns para com os outros e piedade para com Deus — e assim se unirem pelo batismo.",
            "Como multidões acorriam a ele, pois ficavam profundamente tocadas ao ouvir suas palavras, Herodes temeu que tamanha influência sobre o povo pudesse provocar alguma revolta; julgou então mais seguro prendê-lo e mandá-lo matar na fortaleza de Maquero."
          ]
        },
        {
          titulo: "Livro 18, 3.3 & Livro 20, 9.1 — Jesus e Tiago",
          texto: [
            "[Livro 18 — Testimonium Flavianum, forma transmitida]: Por esse tempo apareceu Jesus, homem sábio, realizador de obras surpreendentes, mestre dos homens que recebem a verdade com prazer. Atraiu muitos judeus e também muitos gregos. Quando Pilatos, por denúncia dos principais dentre nós, o condenou à cruz, os que o haviam amado desde o princípio não deixaram de segui-lo; e até hoje não desapareceu a tribo dos cristãos, assim chamados por causa dele.",
            "[Livro 20 — Sobre Tiago, ano 62 d.C.]: Anano, o sumo sacerdote, convocou o Sinédrio de juízes e apresentou diante dele o irmão de Jesus, o chamado Cristo — cujo nome era Tiago — e alguns outros; acusou-os de transgredirem a lei e entregou-os para serem apedrejados."
          ]
        }
      ]
    },
    {
      id: "plinio-trajano",
      prateleira: "historiadores",
      titulo: "Cartas sobre os Cristãos (Epístolas X, 96–97)",
      tituloLombada: "Plínio & Trajano",
      autor: "Plínio, o Jovem & Imperador Trajano",
      ano: "~112 d.C.",
      origem: "Bitínia (atual Turquia) ↔ Roma",
      cor: "#3b4d5c",
      altura: "baixa",
      espessura: "fino",
      fonteNome: "Early Christian Writings — Pliny the Younger",
      fonteUrl: "https://earlychristianwritings.com/pliny.html",
      resumo: "Correspondência oficial entre o governador romano Plínio, o Jovem, e o imperador Trajano no início do século II. É o relato pagão mais antigo que descreve os cultos cristãos ao amanhecer e a política imperial diante da nova fé.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "Por volta do ano 112 d.C., Plínio, o Jovem — advogado, escritor e governador da província romana da Bitínia e Ponto (norte da atual Turquia) — escreveu ao imperador Trajano pedindo orientação sobre como proceder nos julgamentos de cristãos denunciados na província.",
            "A carta de Plínio e a resposta concisa de Trajano sobreviveram intactas na correspondência oficial romana, oferecendo um retrato independente e vívido do cristianismo no começo do século II."
          ]
        },
        {
          titulo: "Carta de Plínio a Trajano (Ep. X, 96)",
          texto: [
            "É meu costume, Senhor, submeter a ti todas as questões sobre as quais tenho dúvida. Nunca participei de inquéritos contra cristãos; por isso não sei o que costuma ser punido ou investigado, nem até que ponto.",
            "Os próprios interrogados afirmavam que toda a sua falta ou erro consistia nisto: costumavam reunir-se em dia fixo, antes do amanhecer, cantar alternadamente um hino a Cristo como a um deus e obrigar-se por juramento não a algum crime, mas a não cometer furtos, roubos ou adultérios, a não faltar à palavra dada nem negar um depósito quando reclamado.",
            "Depois disso, tinham o costume de separar-se e reunir-se novamente para tomar uma refeição comum e inofensiva."
          ]
        },
        {
          titulo: "Resposta do Imperador Trajano (Ep. X, 97)",
          texto: [
            "Seguiste o procedimento correto, meu caro Plínio, ao examinar as causas dos que te foram denunciados como cristãos. Não é possível estabelecer uma regra única e fixa para todos os casos.",
            "Eles não devem ser procurados; se forem denunciados e considerados culpados, devem ser punidos — de modo, porém, que quem negar ser cristão e o provar pelos fatos, isto é, invocando os nossos deuses, obtenha o perdão pelo arrependimento, mesmo que tenha sido suspeito no passado.",
            "Quanto às denúncias anônimas, não devem ser aceitas em acusação alguma: pois constituem péssimo exemplo e não condizem com o nosso tempo."
          ]
        }
      ]
    },
    {
      id: "ditos-oxirrinco",
      prateleira: "textos-antigos",
      titulo: "Ditos de Jesus (Papiros de Oxirrinco P.Oxy. 1, 654 e 655)",
      tituloLombada: "Ditos · Oxirrinco",
      autor: "Tradição de Oxirrinco (Evangelho de Tomé em Grego)",
      ano: "Séc. II–III d.C.",
      origem: "Oxirrinco (Egito)",
      cor: "#6b532e",
      altura: "media",
      espessura: "medio",
      fonteNome: "Early Christian Writings — Gospel of Thomas",
      fonteUrl: "https://earlychristianwritings.com/thomas.html",
      resumo: "Os célebres fragmentos gregos encontrados por Grenfell & Hunt em Oxirrinco a partir de 1897 — ligando diretamente a nossa Biblioteca aos manuscritos originais que você pode consultar na aba Manuscritos.",
      paginas: [
        {
          titulo: "Apresentação Histórica",
          texto: [
            "Em 1897, ao escavarem os montes de areia de Oxirrinco no Egito, Bernard Grenfell e Arthur Hunt encontraram uma pequena folha de papiro (P.Oxy. 1) contendo ditos curtos introduzidos sempre pela fórmula grega 'Legei Iesous' ('Jesus disse').",
            "Mais tarde, em 1903, surgiram outros dois fragmentos (P.Oxy. 654 e 655). Quase meio século depois, com a descoberta da biblioteca copta de Nag Hammadi (1945), confirmou-se que esses papiros eram a versão grega mais antiga do chamado Evangelho de Tomé."
          ]
        },
        {
          titulo: "P.Oxy. 654 — Prólogo e Primeiros Ditos",
          texto: [
            "Estas são as palavras ocultas que Jesus vivo falou, e que Judas, também chamado Tomé, escreveu.",
            "E ele disse: 'Quem encontrar a interpretação destas palavras não provará a morte.'",
            "Jesus disse: 'Aquele que busca não cesse de buscar até que encontre; e quando encontrar, ficará maravilhado; e, maravilhado, reinará; e, reinando, descansará.'",
            "Jesus disse: 'Se aqueles que vos guiam disserem: Eis que o Reino está no céu, então as aves do céu vos precederão. Se disserem que está no mar, então os peixes vos precederão. Mas o Reino está dentro de vós e fora de vós. Quando vos conhecerdes, então sereis conhecidos.'"
          ]
        },
        {
          titulo: "P.Oxy. 1 — Ditos sobre a Presença e a Luz",
          texto: [
            "Jesus disse: 'E então verás claramente para tirar o cisco que está no olho do teu irmão.'",
            "Jesus disse: 'Onde quer que estejam dois, não estão sem Deus; e onde quer que haja um só, eu digo: estou com ele. Levanta a pedra e ali me encontrarás; racha a madeira e eu estou lá.'",
            "Jesus disse: 'Nenhum profeta é bem recebido em sua própria pátria, nem o médico realiza curas entre os que o conhecem.'",
            "Jesus disse: 'Uma cidade edificada sobre o cume de um monte elevado e bem fortificada não pode cair nem ficar escondida.'"
          ]
        }
      ]
    }
  ]
};
