const items = [
    { nome: 'DUPLA GUARDA', foto: '/IMG/ITENS/dupla_guarda.png', tipo: 'DEFESA', preco: 3000, descricao: 'Passivo - Resiliência: Concede 10 de Armadura e Resistência Mágica por cada abate de Monstro Épico.', stats: '+55 de Armadura, +55 de Resistência Mágica' },
    { nome: 'Arcanjo', foto: '/IMG/ITENS/arcanjo.png', tipo: 'MÁGICO', preco: 3000, descricao: 'Passivo - Glória: Cada 1 de Mana concede 1 de Poder de Habilidade. Passivo - Vazio: Restaura 20% da Mana Gasta. ÚNICO - Vazio: Restaura 20% do Mana gasta ao usar uma habilidade.', stats: '+60 de Poder de Habilidade, +500 de Mana' },
    { nome: 'ZHONYAS', foto: '/IMG/ITENS/zhonyas.png', tipo: 'MÁGICO', preco: 2900, descricao: 'Ativo - Estase: Seu campeão fica invulnerável e inalvejável por 2.5 segundos, mas não pode se mover ou usar habilidades durante este tempo.', stats: '+65 de Poder de Habilidade, +45 de Armadura, +10 de Aceleração de Habilidade' },
    { nome: 'SEDENTA', foto: '/IMG/ITENS/sedenta.png', tipo: 'FÍSICO', preco: 3100, descricao: 'Passivo - Drenagem: Concede 12% de Roubo de Vida. Ao abater inimigos, ganha um escudo de 10% de sua Vida máxima.', stats: '+50 de Dano de Ataque, +15 de Aceleração de Habilidade' },
    { nome: 'COLHEDOR DE ESSÊNCIAS', foto: '/IMG/ITENS/colhedor_de_essencia.png', tipo: 'FÍSICO', preco: 2900, descricao: 'Passivo - Essência: Habilidades e ataques restauram 1% da sua mana máxima. Ataques críticos restauram 10% da sua mana máxima.', stats: '+40 de Dano de Ataque, +20% de Chance de Acerto Crítico, +20 de Aceleração de Habilidade' },
    { nome: 'DANÇA DA MORTE', foto: '/IMG/ITENS/danca_da_morte.png', tipo: 'FÍSICO', preco: 3000, descricao: 'Passivo - Dança: O dano físico recebido é convertido em Dano por Sangramento, que é causado ao longo de 3 segundos.', stats: '+40 de Dano de Ataque, +25 de Armadura, +20 de Aceleração de Habilidade' },
    { nome: 'CORAÇÃO DE AÇO', foto: '/IMG/ITENS/coraçao_de_aço.png', tipo: 'DEFESA', preco: 3200, descricao: 'Passivo - Golpe de Aço: Atingir um inimigo com um ataque básico concede Vida máxima e dano adicional. ÚNICO - Golpe de Aço: Receber dano de campeões ou monstros causa Lentidão a atacantes.', stats: '+800 de Vida, +200% de Regeneração de Vida Base' },
    { nome: 'ECLIPSE', foto: '/IMG/ITENS/eclipse.png', tipo: 'FÍSICO', preco: 3100, descricao: 'Passivo - Eclipse: Atingir um inimigo com 2 ataques ou habilidades únicas em 1.5 segundos causa dano físico adicional e concede um escudo. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+45 de Dano de Ataque, +15 de Aceleração de Habilidade' },
    { nome: 'CRIAFENDAS', foto: '/IMG/ITENS/criafendas.png', tipo: 'MÁGICO', preco: 3200, descricao: 'Passivo - Devorar: Causa 2% de dano por segundo. A cada segundo, o dano aumenta em 2% por até 5 segundos. ÚNICO - Vazio: Concede Roubo de Vida de habilidades.', stats: '+80 de Poder de Habilidade, +300 de Vida' },
    { nome: 'ORBE DO INFINITO', foto: '/IMG/ITENS/orb_do_infinito.png', tipo: 'MÁGICO', preco: 2800, descricao: 'Passivo - Fatal: Concede 20% de penetração mágica. Ataques que dão acerto crítico causam 20% de dano mágico adicional.', stats: '+60 de Poder de Habilidade, +200 de Vida, +15 de Aceleração de Habilidade' },
    { nome: 'ÉGIDE DE FOGO', foto: '/IMG/ITENS/edige_de_fogo.png', tipo: 'DEFESA', preco: 2900, descricao: 'Passivo - Imolar: Causa 25 de dano mágico por segundo a inimigos próximos. O dano aumenta com a sua vida máxima. ÚNICO - Imolar: Receber dano de campeões ou monstros causa Lentidão a atacantes.', stats: '+40 de Armadura, +350 de Vida' },
    { nome: 'ARMADILHA YORLDE', foto: '/IMG/ITENS/armadilha_yorlde.png', tipo: 'DEFESA', preco: 2800, descricao: 'Passivo - Trapaceiro: Coloca uma armadilha no chão que causa dano mágico e enraíza inimigos por 1.5 segundos.', stats: '+40 de Armadura, +200 de Vida' },
    { nome: 'DETONADOR MAGNÉTICO', foto: '/IMG/ITENS/detonador_magnetico.png', tipo: 'FÍSICO', preco: 3000, descricao: 'Passivo - Detonar: Atacar um inimigo após usar uma habilidade causa 100 de dano físico adicional. O dano aumenta com o tempo de jogo. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+40 de Dano de Ataque, +10 de Aceleração de Habilidade' },
    { nome: 'ECO DE LUDENS', foto: '/IMG/ITENS/eco_de_ludens.png', tipo: 'MÁGICO', preco: 2800, descricao: 'Passivo - Eco: As habilidades carregam um efeito de Eco. Quando o efeito está totalmente carregado, a próxima habilidade causa dano mágico adicional.', stats: '+70 de Poder de Habilidade, +300 de Mana' },
    { nome: 'FORÇA DA NATUREZA', foto: '/IMG/ITENS/força _da_natureza.png', tipo: 'DEFESA', preco: 2900, descricao: 'Passivo - Absorver: Receber dano de habilidade de campeões inimigos concede Velocidade de Movimento e Resistência Mágica por 4 segundos.', stats: '+45 de Resistência Mágica, +350 de Vida, +10 de Aceleração de Habilidade' },
    { nome: 'ANJO GUARDIÃO', foto: '/IMG/ITENS/ga.png', tipo: 'FÍSICO', preco: 3000, descricao: 'Passivo - Renascimento: Ao sofrer dano letal, você é revivido no mesmo local com 50% de Vida e Mana.', stats: '+40 de Dano de Ataque, +40 de Armadura' },
    { nome: 'PLACA GARGOLÍTICA', foto: '/IMG/ITENS/gargolitica.png', tipo: 'DEFESA', preco: 2900, descricao: 'Passivo - Efeito de Pedra: Concede 50% de Armadura e Resistência Mágica adicionais por 4 segundos ao receber dano de campeões inimigos. O efeito aumenta para 100% se houver pelo menos 3 campeões inimigos por perto.', stats: '+40 de Armadura, +40 de Resistência Mágica, +300 de Vida' },
    { nome: 'ECO HARMÔNICO', foto: '/IMG/ITENS/eco_harmonico.png', tipo: 'MÁGICO', preco: 2800, descricao: 'Passivo - Eco: Curar ou proteger um aliado com habilidades concede um Eco que cura a si mesmo e a um aliado próximo por 40-100 (com base no nível) de Vida. O efeito aumenta com a sua mana. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+60 de Poder de Habilidade, +300 de Mana' },
    { nome: 'HYDRA TITÂNICA', foto: '/IMG/ITENS/hydra_titanica.png', tipo: 'FÍSICO', preco: 3000, descricao: 'Passivo - Golpe Ativo: Seu próximo ataque básico causa dano físico adicional a todos os inimigos próximos. Passivo - Ataques: Seus ataques básicos causam dano físico adicional com base na sua vida máxima. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+40 de Dano de Ataque, +350 de Vida' },
    { nome: 'LADRÃO DE ALMAS', foto: '/IMG/ITENS/ladrao_de_almas.png', tipo: 'MÁGICO', preco: 3000, descricao: 'Passivo - Colheita de Alma: Concede 25 de Poder de Habilidade e 20% de Penetração Mágica. A cada abate ou assistência, ganha 5 de Poder de Habilidade. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+60 de Poder de Habilidade, +300 de Mana' },
    { nome: 'LEMBRETE MORTAL', foto: '/IMG/ITENS/lembrete_mortal.png', tipo: 'FÍSICO', preco: 3100, descricao: 'Passivo - Feridas Dolorosas: Causar dano físico a campeões inimigos aplica 50% de Feridas Dolorosas por 3 segundos. Passivo - Último Suspiro: Concede 30% de Penetração de Armadura e 6% de Penetração de Armadura adicional com ataques críticos.', stats: '+25 de Dano de Ataque, +15% de Velocidade de Ataque, +25% de Chance de Acerto Crítico' },
    { nome: 'LICH BANE', foto: '/IMG/ITENS/lich-bane.png', tipo: 'MÁGICO', preco: 2800, descricao: 'Passivo - Lâmina Arcana: Usar uma habilidade faz com que seu próximo ataque básico cause dano mágico adicional. O dano aumenta com seu poder de habilidade.', stats: '+70 de Poder de Habilidade, +15 de Aceleração de Habilidade, +5% de Velocidade de Movimento' },
    { nome: 'MALMORTIUS', foto: '/IMG/ITENS/malmortius.png', tipo: 'FÍSICO', preco: 3000, descricao: 'Passivo - Salva-Vidas: Quando você sofre dano que reduziria sua Vida abaixo de 30%, você ganha um escudo mágico que absorve 350 de dano mágico.', stats: '+45 de Dano de Ataque, +35 de Resistência Mágica, +10 de Aceleração de Habilidade' },
    { nome: 'TORMENTO DE LYANDRE', foto: '/IMG/ITENS/lyandre.png', tipo: 'MÁGICO', preco: 3100, descricao: 'Passivo - Tormento: Habilidades causam dano de queimação por 3 segundos, com base na vida do alvo. O dano é dobrado em alvos com efeito de lentidão.', stats: '+80 de Poder de Habilidade, +300 de Vida' },
    { nome: 'MANTO', foto: '/IMG/ITENS/manto.png', tipo: 'DEFESA', preco: 2900, descricao: 'Passivo - Defesa: Concede 40 de Armadura e Resistência Mágica. A cada 100 de vida máxima, concede 1 de Armadura e Resistência Mágica adicional.', stats: '+40 de Armadura, +40 de Resistência Mágica' },
    { nome: 'PRESA DA SERPENTE', foto: '/IMG/ITENS/presa_da_serpente.png', tipo: 'FÍSICO', preco: 2800, descricao: 'Passivo - Caça de Escudos: Seus ataques básicos causam dano físico adicional a inimigos com escudos. Ao atingir um inimigo com escudo, reduz a eficácia do escudo.', stats: '+45 de Dano de Ataque, +15 de Penetração de Armadura' },
    { nome: 'PROTOBELT', foto: '/IMG/ITENS/protobelt.png', tipo: 'MÁGICO', preco: 2900, descricao: 'Ativo - Propulsão Hextec: Dispara uma série de projéteis em uma linha, causando dano mágico e impulsionando você para frente.', stats: '+70 de Poder de Habilidade, +250 de Vida' },
    { nome: 'RABADON', foto: '/IMG/ITENS/rabadon.png', tipo: 'MÁGICO', preco: 3000, descricao: 'Passivo - Poder: Aumenta seu Poder de Habilidade total em 30%.', stats: '+100 de Poder de Habilidade' },
    { nome: 'RUPTOR DIVINO', foto: '/IMG/ITENS/ruptor_divino.png', tipo: 'FÍSICO', preco: 3100, descricao: 'Passivo - Lâmina Arcana: Após usar uma habilidade, seu próximo ataque básico causa dano físico adicional com base na vida do alvo.', stats: '+40 de Dano de Ataque, +20 de Aceleração de Habilidade, +400 de Vida' },
    { nome: 'SERYLDA', foto: '/IMG/ITENS/serylda.png', tipo: 'FÍSICO', preco: 2900, descricao: 'Passivo - Gélido: Habilidades de dano físico aplicam 30% de Lentidão por 1 segundo. Passivo - Último Suspiro: Concede 30% de Penetração de Armadura.', stats: '+40 de Dano de Ataque, +20 de Aceleração de Habilidade' },
    { nome: 'STERAKS', foto: '/IMG/ITENS/steraks.png', tipo: 'FÍSICO', preco: 3000, descricao: 'Passivo - Força do Bárbaro: Ao receber dano letal, você ganha um escudo que absorve dano e aumenta seu tamanho por 4 segundos.', stats: '+45 de Dano de Ataque, +400 de Vida' },
    { nome: 'TRIDENTE', foto: '/IMG/ITENS/tridente.png', tipo: 'MÁGICO', preco: 3200, descricao: 'Passivo - Lâmina Mágica: Após usar uma habilidade, seu próximo ataque básico causa dano mágico adicional. O dano aumenta com seu poder de habilidade.', stats: '+70 de Poder de Habilidade, +300 de Mana' },
    { nome: 'TURÍBULO', foto: '/IMG/ITENS/turibulo.png', tipo: 'MÁGICO', preco: 2800, descricao: 'Passivo - Bênção do Vento: Curar ou proteger um aliado concede a ambos velocidade de ataque e dano mágico adicional em ataques básicos por 6 segundos.', stats: '+60 de Poder de Habilidade, +150 de Mana, +15% de Cura e Escudo' },
    { nome: 'TRINDADE', foto: '/IMG/ITENS/trindade.png', tipo: 'FÍSICO', preco: 3300, descricao: 'Passivo - Lâmina Arcana: Após usar uma habilidade, seu próximo ataque básico causa dano físico adicional. Passivo - Fúria: Concede 20 de Velocidade de Movimento após atacar uma unidade.', stats: '+30 de Dano de Ataque, +30 de Velocidade de Ataque, +300 de Vida, +20 de Aceleração de Habilidade' },
    { nome: 'VENDAVAL', foto: '/IMG/ITENS/vendaval.png', tipo: 'FÍSICO', preco: 3100, descricao: 'Ativo - Vendaval: Dispara um projétil em linha reta que causa dano físico e empurra inimigos para trás. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+50 de Dano de Ataque, +20% de Chance de Acerto Crítico, +20 de Aceleração de Habilidade' },
    { nome: 'WARMOGS', foto: '/IMG/ITENS/warmogs.png', tipo: 'DEFESA', preco: 2800, descricao: 'Passivo - Armadura de Warmog: Se você tiver pelo menos 2000 de vida máxima, regenera uma grande quantidade de Vida por segundo. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+800 de Vida, +150% de Regeneração de Vida Base' },
    { nome: 'YOMMUS', foto: '/IMG/ITENS/youmuus.png', tipo: 'FÍSICO', preco: 2800, descricao: 'Ativo - Assalto Espectral: Concede 40 de Velocidade de Movimento e 10 de Penetração de Armadura por 6 segundos. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+40 de Dano de Ataque, +15 de Penetração de Armadura' },
    { nome: 'CONVERÇÃO DE ZEKE', foto: '/IMG/ITENS/zeke.png', tipo: 'DEFESA', preco: 2700, descricao: 'Passivo - Convoca: Concede um aliado para usar como seu portador do Convoca. Ao lançar uma habilidade de controle de grupo, você e seu portador do Convoca causam dano adicional em seus próximos ataques.', stats: '+40 de Armadura, +300 de Vida' },
    { nome: 'BOTA DE RESISTÊNCIA MÁGICA', foto: '/IMG/ITENS/bota_,r.png', tipo: 'DEFESA', preco: 900, descricao: 'Passivo - Velocidade de Movimento: Concede 45 de Velocidade de Movimento. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+45 de Resistência Mágica' },
    { nome: 'BOTA DE DANO FÍSICO', foto: '/IMG/ITENS/bota_de_ad.png', tipo: 'FÍSICO', preco: 900, descricao: 'Passivo - Velocidade de Movimento: Concede 45 de Velocidade de Movimento. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+20 de Dano de Ataque' },
    { nome: 'BOTA DE VELOCIDADE DE ATAQUE', foto: '/IMG/ITENS/bota_de_atk.png', tipo: 'FÍSICO', preco: 900, descricao: 'Passivo - Velocidade de Movimento: Concede 45 de Velocidade de Movimento. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+15% de Velocidade de Ataque' },
    { nome: 'BOTA DE REDUÇÃO DE HABILIDADE', foto: '/IMG/ITENS/bota_de_cdr.png', tipo: 'DEFESA', preco: 900, descricao: 'Passivo - Velocidade de Movimento: Concede 45 de Velocidade de Movimento. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+15 de Aceleração de Habilidade' },
    { nome: 'BOTA DE REGENERAÇÃO DE MANA', foto: '/IMG/ITENS/bota_de_mana.png', tipo: 'MÁGICO', preco: 900, descricao: 'Passivo - Velocidade de Movimento: Concede 45 de Velocidade de Movimento. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+200 de Mana' },
    { nome: 'BANSHEE', foto: '/IMG/ITENS/banshee.png', tipo: 'DEFESA', preco: 2900, descricao: 'Passivo - Véu da Banshee: Concede um escudo que bloqueia a próxima habilidade de um campeão inimigo. O escudo é recarregado a cada 40 segundos.', stats: '+60 de Poder de Habilidade, +50 de Resistência Mágica' },
    { nome: 'BANDANA DE MERCÚRIO', foto: '/IMG/ITENS/bandana.png', tipo: 'DEFESA', preco: 2800, descricao: 'Ativo - Quebra-Correntes: Remove todos os efeitos de controle de grupo do seu campeão. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+40 de Resistência Mágica, +40 de Armadura' },
    { nome: 'BOTA DE DEFESA FÍSICA', foto: '/IMG/ITENS/bota_fs.png', tipo: 'DEFESA', preco: 900, descricao: 'Passivo - Velocidade de Movimento: Concede 45 de Velocidade de Movimento. ÚNICO - Vazio: Concede 10% de Velocidade de Movimento por 3 segundos.', stats: '+45 de Armadura' }
];

const itemListContainer = document.querySelector('.item-list');

function createItemCard(item) {
    const card = document.createElement('div');
    card.classList.add('item-card');

    const itemImage = document.createElement('img');
    itemImage.src = item.foto;
    itemImage.alt = item.nome;

    const itemName = document.createElement('h2');
    itemName.textContent = item.nome;

    const itemType = document.createElement('h3');
    itemType.textContent = item.tipo;

    const itemDescription = document.createElement('p');
    itemDescription.textContent = item.descricao;

    const itemStats = document.createElement('p');
    itemStats.innerHTML = `<strong>Status:</strong> ${item.stats}`;

    const itemPrice = document.createElement('div');
    itemPrice.classList.add('price');
    itemPrice.innerHTML = `<img src="/IMG/moeda.jpg" alt="Ouro"><span>${item.preco}</span>`;

    card.appendChild(itemImage);
    card.appendChild(itemName);
    card.appendChild(itemType);
    card.appendChild(itemStats);
    card.appendChild(itemDescription);
    card.appendChild(itemPrice);

    return card;
}

items.forEach(item => {
    const itemCard = createItemCard(item);
    itemListContainer.appendChild(itemCard);
});