/**
 * Catálogo estático de habilidades especiais do Bestiário Selvagem.
 * Para adicionar novas habilidades cadastradas no MongoDB, execute: npm run sincronizar-estatica
 */

/** @type {import('../js/tipos.js').HabilidadeEstatica[]} */
export const HABILIDADES = [
  {
    id: '6b0cd9568ff28180ac50f70e',
    nome: 'Andar nas Paredes',
    regraGeral: 'Algumas criaturas têm a habilidade de andar nas paredes. Elas automaticamente andam em superfícies verticais ou invertidas da mesma maneira que um humano anda sobre a terra.\n\nA taxa de movimento de uma criatura que Anda Nas Paredes é sua Movimentação padrão. Ela pode correr normalmente quando anda nas paredes, a menos que o texto específico da criatura diga o contrário.',
  },
  {
    id: '6b0cd9568ff28180ac50f70f',
    nome: 'Aquático',
    regraGeral: 'A criatura é nativa da água. É uma nadadora natural e não pode se afogar. Sua movimentação dentro da água é especificada na habilidade Aquático.',
  },
  {
    id: '6b0cd9568ff28180ac50f710',
    nome: 'Armadura',
    regraGeral: 'A Armadura da criatura é escrita entre parênteses ao lado do total de Resistência da criatura e já devidamente somada. Pele coriácea ou grossa geralmente fornece 2 pontos de Armadura. Criaturas como um estegossauro geralmente têm 4 ou mais pontos de proteção. Criaturas sobrenaturais podem ter valores de Armadura muito maiores. Uma estátua viva, por exemplo, pode ter 8 pontos ou mais de Armadura.',
  },
  {
    id: '6b0cd9568ff28180ac50f711',
    nome: 'Armas de Sopro',
    regraGeral: 'Dragões e outros "sopradores de fogo" usam um Modelo de Cone para seus ataques (veja Ataques de Área na pág. 115). Ataques de sopro podem ser Evadidos (pág. 122).\n\nA menos que a descrição da criatura diga o contrário, ataques de sopro levam o turno inteiro da criatura — elas não podem realizar Ações Múltiplas na mesma rodada em que realizam um ataque de sopro.',
  },
  {
    id: '6b0cd9568ff28180ac50f712',
    nome: 'Ataque Dilacerante',
    regraGeral: 'Algumas criaturas têm garras ou armas realmente cruéis. Vítimas Abaladas ou Feridas por um Ataque Dilacerante estão sangrando e devem fazer uma rolagem de Vigor como uma ação livre no início do seu próximo turno.\n\nFalha causa um Ferimento e a vítima deve fazer outra rolagem de Vigor no seu próximo turno. Sucesso significa que a vítima não sofrerá mais um Ferimento, mas deverá fazer uma rolagem de Vigor no início do próximo turno. Uma ampliação cessará o sangramento e não será necessário fazer outras rolagens devido a esse ataque.\n\nUma rolagem bem-sucedida de Curar cessa a hemorragia.',
  },
  {
    id: '6b0cd9568ff28180ac50f713',
    nome: 'Atordoar',
    regraGeral: 'Uma criatura com esta habilidade geralmente tem um ataque elétrico, toxina leve, golpe mental ou manifestação similar. Quando ela atinge uma personagem (mesmo que não cause dano), é necessário uma rolagem de Vigor menos qualquer penalidade listada ou fica em Estado Atordoado (pág. 117).',
  },
  {
    id: '6b0cd9568ff28180ac50f714',
    nome: 'Atropelar',
    regraGeral: 'Elefantes, rinocerontes e outras criaturas grandes podem atropelar suas vítimas e pisoteá-las enquanto se movem pelo menos 5 quadros (10 metros) em linha reta. Isso se aplica apenas quando o oponente é pelo menos dois Tamanhos menor. Veja as estatísticas das criaturas para efeitos especiais.\n\nQualquer um no caminho da criatura deve Evadir ou sofre o dano listado. Aqueles pisoteados podem atacar após a criatura passar, se possível (veja Retirada de Combate Corpo a Corpo em Savage Worlds Edição Aventura), a menos que tenha Retirada ou outra habilidade similar.',
  },
  {
    id: '6b0cd9568ff28180ac50f715',
    nome: 'Cavar',
    regraGeral: 'De vermes gigantes a humanoides da areia, muitas criaturas conseguem cavar debaixo da terra e se mover dentro dela.\n\nCriaturas escavadoras podem criar túneis subterrâneos e reaparecer em outro lugar para realizarem ataques surpresa devastadores contra oponentes. A distância que a criatura pode cavar em seu turno está escrita imediatamente após sua habilidade Cavar.\n\nUma criatura escavadora pode criar um túnel com sua ação e, no mesmo turno, pode emergir do solo em qualquer ponto dentro da sua Movimentação de cavar. Ela não pode ser atacada enquanto estiver sob a terra a menos que o atacante tenha algum meio especial de detectá-la e seu ataque possa penetrar na terra entre eles, atravessando-a.\n\nCriaturas escavadoras emergem debaixo de oponentes e podem atacar de surpresa. Se o alvo não estava ciente da sua presença, a criatura faz uma rolagem resistida de Furtividade contra Perceber da vítima. Se a criatura vencer, o alvo fica Vulnerável apenas para ela. Com uma ampliação, consegue a Finalização. Alvos Aguardando podem tentar interromper o ataque antes que ele ocorra.\n\nEscavadores geralmente não podem surpreender oponentes depois que sua presença for descoberta, mas ainda podem cavar em busca de proteção e mobilidade.',
  },
  {
    id: '6b0cd9568ff28180ac50f716',
    nome: 'Chifres',
    regraGeral: 'Veja Armas Naturais, pág. 114.',
  },
  {
    id: '6b0cd9568ff28180ac50f717',
    nome: 'Colossal',
    regraGeral: 'Criaturas Colossais são aquelas com ao menos Tamanho 12 ou maior. Monstros clássicos de filmes como Godzilla entram nesta categoria.\n\nMonstros Colossais têm Armadura Pesada, podem receber três Ferimentos adicionais e seus ataques contam como Arma Pesada.\n\nPisotear: Uma criatura Colossal pode pisotear usando um modelo de explosão (o tamanho do modelo é determinado pelo Mestre baseado na "pegada" do monstro). O ataque ignora modificadores de Escala e é uma rolagem resistida de Atletismo contra Agilidade (rolagens individuais para cada alvo). Personagens que não conseguirem sair do caminho são pisoteadas e sofrem dano igual à Força da criatura.',
  },
  {
    id: '6b0cd9568ff28180ac50f718',
    nome: 'Construto',
    regraGeral: 'Robôs, golens e outros objetos animados são coletivamente chamados de "construtos". Alguns são criaturas conscientes, enquanto outros são meros autômatos seguindo a vontade dos seus mestres.\n\nSeja qual for sua origem ou material, construtos têm várias vantagens inerentes sobre criaturas de carne e osso.\n\nConstrutos adicionam +2 quando tentam se recuperar de Abalado, ignoram 1 ponto por penalidades por Ferimentos, não respiram ou comem, são imunes a doenças e veneno, não ficam Sangrando e Ferimentos são removidos com Consertar em vez de Curar, sem a "Hora de Ouro".',
  },
  {
    id: '6b0cd9568ff28180ac50f719',
    nome: 'Destemido',
    regraGeral: 'Criaturas sem mente, alguns mortos-vivos, robôs e afins não sofrem das fraquezas da mente mortal. Criaturas Destemidas são imunes a efeitos de Medo e Intimidação. Contudo, elas ainda podem ser Provocadas (geralmente porque isso chama sua atenção em vez de causar um estresse emocional).',
  },
  {
    id: '6b0cd9568ff28180ac50f71a',
    nome: 'Drenar Energia',
    regraGeral: 'Com um ataque ou toque bem-sucedido, a vítima deve fazer uma rolagem (normalmente de Vigor) ou perde um tipo de dado do atributo alvo.\n\nSe o ataque reduziria um atributo abaixo de d4, a vítima fica Incapacitada até ser curada ou recuperar um tipo de dado (veja a seguir). Se o atributo alvo era Vigor, é necessário fazer uma rolagem de Vigor no final de seu próximo turno ou morre.\n\nRecuperação: A menos que tenha morrido, a vítima recupera um tipo de dado a cada 24 horas, ou se receber ajuda com o modificador Restauração.',
  },
  {
    id: '6b0cd9568ff28180ac50f71b',
    nome: 'Elemental',
    regraGeral: 'Ar, terra, fogo e água formam a base dos reinos elementais, onde vivem criaturas estranhas e incompreensíveis.\n\nElementais têm corpos de pura terra, água, ar ou fogo, e assim ignoram dano adicional por Ataques Localizados, ignoram 1 ponto de Penalidades por Ferimento, não respiram ou comem, são imunes a doenças e veneno e só podem receber cura mágica ou natural.',
  },
  {
    id: '6b0cd9568ff28180ac50f71c',
    nome: 'Engolir',
    regraGeral: 'Com um ataque de mordida bem-sucedido, a vítima deve fazer uma rolagem de Evasão ou é engolida. No final dos turnos subsequentes da criatura, qualquer um engolido deve fazer uma rolagem de Vigor -2 ou recebe um Ferimento por ser esmagado pelo trato digestivo e pela ação corrosiva de sucos digestivos. Isso continua até que se liberte ou morra.\n\nSe a criatura é Abalada ou Ferida por dentro (ignorando sua Armadura!), todos dentro recebem imediatamente uma rolagem de Atletismo para escapar. Se o monstro for Abalado ou Ferido pelo lado de fora, a rolagem para escapar é feita com -2.\n\nDesafios Apropriados (tais como pimenta no nariz, ânsia causada por um feitiço ou veneno etc., a critério do Mestre) podem fazer a criatura tossir, espirrar ou vomitar. Isso dá a todos dentro dela uma rolagem de Atletismo para escapar.',
  },
  {
    id: '6b0cd9568ff28180ac50f71d',
    nome: 'Esmagar',
    regraGeral: 'O monstro aprendeu a caçar ou lidar com oponentes menores. Ele ignora até 4 pontos de penalidades de Escala ao atacar criaturas menores que ele.',
  },
  {
    id: '6b0cd9568ff28180ac50f71e',
    nome: 'Etéreo',
    regraGeral: 'Fantasmas, sombras, fogo-fátuo e criaturas intangíveis similares não têm forma no mundo físico (ou podem ter ou não, dependendo da sua vontade). Podem passar por objetos físicos, não podem sofrer ferimentos por ataques não-mágicos e podem permanecer invisíveis se assim desejarem. Criaturas etéreas são afetadas por itens e armas mágicas e por poderes sobrenaturais.\n\nA menos que a descrição diga o contrário, criaturas etéreas podem arremessar objetos, portar armas, ou mesmo empurrar personagens aterrorizadas escada abaixo.',
  },
  {
    id: '6b0cd9568ff28180ac50f71f',
    nome: 'Fraqueza',
    regraGeral: 'Algumas criaturas sofrem dano adicional ou só podem ser feridas por sua Fraqueza. Uma criatura feita de gelo, por exemplo, pode sofrer dano dobrado por fogo. Veja a descrição da criatura para ver os efeitos em particular.',
  },
  {
    id: '6b0cd9568ff28180ac50f720',
    nome: 'Fraqueza Ambiental',
    regraGeral: 'A criatura é suscetível a um tipo de energia ou substância em particular, como frio, calor, ferro, etc.\n\nDano da fonte é aumentado em 4 e a criatura subtrai 4 para resistir a Perigos correspondentes ou poderes com Manifestações similares.',
  },
  {
    id: '6b0cd9568ff28180ac50f721',
    nome: 'Garras',
    regraGeral: 'Veja Armas Naturais, pág. 114.',
  },
  {
    id: '6b0cd9568ff28180ac50f722',
    nome: 'Gosma',
    regraGeral: 'Criaturas que na verdade são colônias de milhões de criaturas microscópicas independentes, como cubos gelatinosos, ignoram penalidades de invisibilidade e Iluminação. Elas não dormem e são imunes a ataques localizados, veneno, paralisia, sono, Atordoar, cegar, Intimidar, Provocar e fantoche.',
  },
  {
    id: '6b0cd9568ff28180ac50f723',
    nome: 'Imparável',
    regraGeral: 'A criatura tem uma vontade forte, proteções mágicas ou é corpulenta. Ela recebe no máximo um Ferimento por ataque, não importa quantos Ferimentos seriam causados (após rolagens de Absorção serem feitas).\n\nSe a Carta de Ação do atacante é um Curinga, ele pode ignorar esta regra. Alguns itens mágicos ou Fraquezas de uma criatura também podem ignorar a habilidade Imparável, como listado na descrição.',
  },
  {
    id: '6b0cd9568ff28180ac50f724',
    nome: 'Imunidade',
    regraGeral: 'Criaturas nascidas no fogo não são afetadas por calor e um horror feito de pura eletricidade não sofre dano por um ataque de raio com Manifestação elétrica. Imunidades são para tipos específicos de ataques como fogo, frio, eletricidade e assim por diante. Tais criaturas não têm Invulnerabilidade (pág. 214), elas apenas ignoram dano e ataques Atordoantes dos tipos específicos de ataques nomeados.',
  },
  {
    id: '6b0cd9568ff28180ac50f725',
    nome: 'Infecção',
    regraGeral: 'A mordida de um vampiro, uma horrenda criatura aracnídea que injeta ovos sob a pele de suas vítimas e até mesmo os arranhões de ratos infectados são exemplos de uso de Infecção.\n\nPersonagens Abaladas ou Feridas por uma criatura com Infecção devem fazer uma rolagem de Vigor. Modificadores na rolagem são listados na descrição da criatura, bem como os efeitos de falha.',
  },
  {
    id: '6b0cd9568ff28180ac50f726',
    nome: 'Infravisão',
    regraGeral: 'Animais noturnos geralmente enxergam no espectro infravermelho — isso significa que podem "enxergar" detectando calor. Criaturas com Infravisão diminuem pela metade penalidades por iluminação ruim quando atacam alvos que irradiam calor (incluindo inimigos invisíveis).\n\nPersonagens inteligentes podem encontrar meios de mascarar seu calor de tais criaturas. Espalhar lama fria sobre o corpo ou vestir roupas especiais que filtram calor geralmente obscurecem o alvo daqueles que têm Infravisão.\n\nGeralmente, humanoides com Infravisão também têm visão normal.',
  },
  {
    id: '6b0cd9568ff28180ac50f727',
    nome: 'Invulnerabilidade',
    regraGeral: 'Alguns Contos Selvagens trazem horrores invulneráveis que só podem ser derrotados ao se descobrir sua fraqueza.\n\nCriaturas invulneráveis ignoram dano conforme listado em sua descrição. A menos que especificado de outra forma, elas podem ser Abaladas ou Atordoadas, mas não Feridas por outras formas de dano. Um deus antigo obscuro que foi trazido de volta à vida por cultistas imprudentes, por exemplo, pode ser vulnerável apenas a fragmentos de vidro coletados de uma igreja.',
  },
  {
    id: '6b0cd9568ff28180ac50f728',
    nome: 'Medo',
    regraGeral: 'Monstros particularmente assustadores provocam testes de Medo em todos que os virem. Alguns monstros realmente aterradores também podem infligir penalidades em testes de Medo. Uma criatura com Medo -2, por exemplo, faz com que todos que a vejam façam seus testes de Medo com -2. Veja as regras de Medo na pág. 140 para saber os efeitos.',
  },
  {
    id: '6b0cd9568ff28180ac50f729',
    nome: 'Mordida',
    regraGeral: 'Veja Armas Naturais, pág. 114.',
  },
  {
    id: '6b0cd9568ff28180ac50f72a',
    nome: 'Morto-Vivo',
    regraGeral: 'Zumbis, esqueletos e horrores físicos similares são particularmente difíceis de se destruir. Abaixo estão os benefícios de ser tal abominação.\n\n- Adicionam +2 em Resistência e rolagens de Espírito para se recuperarem do Estado Abalado, ignoram dano adicional por Ataques Localizados, ignoram 1 ponto de penalidades por Ferimento, não respiram ou comem, são imunes a doença e veneno, não ficam Sangrando e só podem ser curados com cura mágica.',
  },
  {
    id: '6b0cd9568ff28180ac50f72b',
    nome: 'Olhar',
    regraGeral: 'Muitas criaturas podem ferir, paralisar ou até mesmo transformar em pedra aqueles que encontram seu olhar. Por padrão, um ataque de olhar é uma ação limitada que tem como alvo um único indivíduo dentro de 5 quadros (10 metros) que resiste com Vigor a qualquer penalidade listada ou sofre os efeitos.\n\nSe o olhar tiver que encontrar os olhos da vítima (declarado em sua descrição), uma presa cautelosa pode evitar o olhar para adicionar +4 à sua rolagem de Vigor para resistir ao custo de uma penalidade de -4 para direcionar ataques contra a criatura. Se estiver completamente vendada, a penalidade aumenta para -6, mas a personagem fica imune ao olhar.',
  },
  {
    id: '6b0cd9568ff28180ac50f72c',
    nome: 'Pancada',
    regraGeral: 'Criaturas grandes podem usar seus corpos, ou partes deles, para golpear seus oponentes durante o combate. Veja as estatísticas das criaturas para efeitos especiais.',
  },
  {
    id: '6b0cd9568ff28180ac50f72d',
    nome: 'Paralisia',
    regraGeral: 'Venenos paralisantes são discutidos em Veneno, veja adiante. Outras criaturas podem paralisar suas vítimas com magia, eletricidade ou outras fontes. Vítimas que sofrerem dano ou um resultado Abalado de tal criatura devem fazer uma rolagem de Vigor ou ficam em Estado Atordoado. Elas também ficam paralisadas e são incapazes de agir — até mesmo falar — por 2d6 rodadas (ou mais, se especificado de outra forma).',
  },
  {
    id: '6b0cd9568ff28180ac50f72e',
    nome: 'Poderes Inatos',
    regraGeral: 'Algumas criaturas extraordinárias têm habilidades mágicas com efeitos ou poderes semelhantes a feitiços.\n\nAtivar um poder inato é uma ação e segue todas as regras do poder como Distância, linha de visão etc.\n\nPoderes Automáticos: Esses poderes não necessitam de uma rolagem de ativação. Um poder menor confere o efeito de um sucesso padrão e um poder maior confere o efeito de uma ampliação. Isso é válido mesmo que o poder normalmente necessite de uma rolagem de ataque.\n\nPoderes Resistidos: Esses poderes devem ser resistidos pelo alvo. Um poder menor determina que a dificuldade para resistir é 4 (um sucesso), um poder maior determina que a dificuldade para resistir é 8 (uma ampliação).\n\nRolagens de Poderes: Se uma habilidade necessitar de uma rolagem de Característica, a perícia ou atributo está listado entre parênteses após o poder, da seguinte forma: invisibilidade (Espírito). Uma Falha Crítica causa Fadiga.\n\nDuração: Criaturas não precisam gastar Pontos de Poder para manter poderes inatos.\n\nModificadores de Poder: Poderes inatos não podem usar Modificadores de Poder, a menos que indicado o contrário.',
  },
  {
    id: '6b0cd9568ff28180ac50f72f',
    nome: 'Regeneração',
    regraGeral: 'As lendas dizem que trolls, vampiros e outros tipos de criaturas lendárias podem Regenerar danos causados a elas.\n\nRegeneração se divide em dois tipos: Rápida e Lenta.\n\n- Rápida: Criaturas Feridas fazem uma rolagem de Vigor a cada rodada — mesmo depois de serem Incapacitadas. Um sucesso cura um Ferimento (ou remove o Estado Incapacitado) e uma ampliação cura um Ferimento adicional. Ferimentos causados por certos tipos de dano listados na descrição da criatura não regeneram, mas ainda podem ser curados naturalmente. Trolls não podem regenerar Ferimentos causados por fogo, por exemplo.\n- Lenta: A criatura faz uma rolagem de cura natural uma vez por dia.',
  },
  {
    id: '6b0cd9568ff28180ac50f730',
    nome: 'Resiliente/Muito Resiliente',
    regraGeral: 'Extras de elite são mais resistentes do que o normal. Isso pode incluir uma ancestralidade especial de orcs em um cenário de fantasia, capangas ou agentes particularmente durões em um mundo moderno ou até mesmo animais mutantes criados no laboratório de algum cientista louco.\n\nExtras Resilientes podem receber um Ferimento antes de ficarem Incapacitados, enquanto Extras Muito Resilientes podem receber dois. Cartas Selvagens não podem ser Resilientes ou Muito Resilientes. Essas habilidades existem para aproximar um seleto grupo de Extras dos heróis e dos vilões que os lideram.',
  },
  {
    id: '6b0cd9568ff28180ac50f731',
    nome: 'Resistência Ambiental',
    regraGeral: 'A criatura é resistente (mas não imune) a um tipo de energia ou substância em particular, como frio, calor, ferro, etc.\n\nDano da fonte é reduzido em 4 e a criatura adiciona +4 para resistir a Perigos correspondentes ou poderes com Manifestações similares.',
  },
  {
    id: '6b0cd9568ff28180ac50f732',
    nome: 'Robusto',
    regraGeral: 'Criaturas duronas ou determinadas não tombam devido a ferimentos menores, não importa quantos sofram. É necessário um golpe decisivo para abater uma dessas tenazes criaturas.\n\nSe a fera for Abalada, outro resultado Abalado não provoca um Ferimento.',
  },
  {
    id: '6b0cd9568ff28180ac50f733',
    nome: 'Sem Mente',
    regraGeral: 'A criatura é imune a fantoche, Intimidar, Provocar e qualquer tentativa de manipulação com habilidades de Desafio que usem Astúcia.',
  },
  {
    id: '6b0cd9568ff28180ac50f734',
    nome: 'Sentido Cego',
    regraGeral: 'Criaturas com esta habilidade podem perceber o ambiente usando sentidos não visuais. Isso inclui um sentido aguçado de olfato, ecolocalização, ou a habilidade de sentir vibrações no solo ou até mesmo no ar. Elas ignoram invisibilidade, ilusão e todas as penalidades por Iluminação.',
  },
  {
    id: '6b0cd9568ff28180ac50f735',
    nome: 'Tamanho',
    regraGeral: 'Tamanho concede um bônus em Resistência (ou penalidade para criaturas pequenas) e é um guia para a Força típica das criaturas naquela faixa em geral.\n\nO Tamanho geralmente é baseado em massa, mas existem exceções para criaturas extremamente grandes, mas fracas, criaturas pequenas porém fortes, etc.\n\nModificadores de Escala são explicados em Tamanho e Escala na pág. 127.\n\nFerimentos Adicionais: Criaturas Grandes podem receber um Ferimento adicional, Enormes dois e Colossais três. A penalidade máxima por Ferimentos sempre é três. Isso se acumula com Resiliente/Muito Resiliente (veja pág. 214).\n\nTais criaturas geralmente têm Alcance igual aos Ferimentos adicionais concedidos pelo Tamanho.',
  },
  {
    id: '6b0cd9568ff28180ac50f736',
    nome: 'Táticas de Bando',
    regraGeral: 'A criatura adiciona seu bônus de Agrupar em sua rolagem de dano de Lutar, assim como na rolagem de ataque.',
  },
  {
    id: '6b0cd9568ff28180ac50f737',
    nome: 'Tentáculos',
    regraGeral: 'A criatura tem um número de ações com seus tentáculos especificado em sua descrição (normalmente 2 ou 4) que pode ser usado uma vez por turno. Todas as ações com tentáculos da criatura contam coletivamente como uma das três ações potenciais da criatura naquele turno e devem ser possíveis de serem realizadas com os tentáculos de alguma forma — normalmente um ataque de Lutar, Atirar ou agarrão (a critério do Mestre). Um polvo gigante com quatro ações com tentáculos, por exemplo, pode realizar quatro ataques como uma ação e ainda ter duas ações restantes.\n\nSe a criatura for uma Carta Selvagem, rola seu Dado Selvagem para cada ação com tentáculos, como de costume. Se realizar outras ações em seu turno, tais como Provocar ou conjurar um feitiço, essas ações e as realizadas pelos tentáculos são afetadas pelas penalidades de ações múltiplas, como de costume.\n\nRolagens de Agarrar feitas com os tentáculos recebem um bônus de +2 e Esmagar causa dano igual a Força da criatura a menos que indicado o contrário.\n\nCortar um tentáculo é um Ataque Localizado. Se o dano exceder a Resistência da criatura, o membro é cortado e o monstro fica Abalado. Se já estava Abalado, ele recebe um Ferimento.',
  },
  {
    id: '6b0cd9568ff28180ac50f738',
    nome: 'Veneno',
    regraGeral: 'Cobras, aranhas e outras criaturas injetam veneno através de mordidas ou arranhões.\n\nPara fazê-lo, a criatura deve causar ao menos um resultado de Abalado na vítima, que então faz uma rolagem de Vigor modificada pela força do veneno (listado entre parênteses depois da habilidade Veneno da criatura). Os efeitos de falha são descritos com mais detalhes na seção Perigos (pág. 142).',
  },
  {
    id: '6b0cd9568ff28180ac50f739',
    nome: 'Visão da Noite',
    regraGeral: 'Algumas criaturas prosperam na escuridão da noite ou nas profundezas escuras do subterrâneo de cavernas e masmorras. Criaturas com Visão da Noite ignoram todas as penalidades por Iluminação.',
  },
  {
    id: '6b0cd9568ff28180ac50f73a',
    nome: 'Visão de 360°',
    regraGeral: 'Algumas criaturas possuem a capacidade de enxergar em todas as direções, geralmente devido a características físicas únicas. Criaturas com Visão de 360° ignoram um ponto de bônus de Agrupar, adicionam +2 às rolagens de Perceber para resistir a ataques de Furtividade e não podem ser alvo de um Ataque Furtivo.',
  },
  {
    id: '6b0cd9568ff28180ac50f73b',
    nome: 'Visão no Escuro',
    regraGeral: 'Visão no Escuro ignora penalidades por Penumbra e Escuridão (mas não por Escuro como um Breu).',
  },
  {
    id: '6b0cd9568ff28180ac50f73c',
    nome: 'Voo',
    regraGeral: 'A criatura pode voar com a Movimentação listada. Usa Atletismo para manobrar em perseguições ou outras situações.',
  },
];
