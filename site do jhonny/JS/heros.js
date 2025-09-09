const campeoes = [
    {
        nome: 'Gwen',
        foto: '/IMG/CAMPEOES/gwen.png',
        funcao: 'Lutadora',
        descricao: 'Uma boneca criada por uma costureira, trazida à vida por magia antiga.'
    },
    {
        nome: 'Lux',
        foto: '/IMG/CAMPEOES/lux.png',
        funcao: 'Maga',
        descricao: 'Uma maga de Demacia com domínio da luz, trazendo esperança e poder.'
    },
    {
        nome: 'Yone',
        foto: '/IMG/CAMPEOES/yone.png',
        funcao: 'Assassino',
        descricao: 'Irmão de Yasuo, condenado a lutar contra os demônios que o perseguem.'
    },
    {
        nome: 'Samira',
        foto: '/IMG/CAMPEOES/samira.png',
        funcao: 'Atiradora',
        descricao: 'Uma pistoleira de Noxus que vive pelo estilo e adrenalina da batalha.'
    },
    {
        nome: 'Maokai',
        foto: '/IMG/CAMPEOES/maokai.png',
        funcao: 'Tanque',
        descricao: 'Um grande e vingativo Ent, que luta contra os terrores das Ilhas das Sombras para restaurar sua terra natal.'
    },
    {
        nome: 'Lucian',
        foto: '/IMG/CAMPEOES/lucian.png',
        funcao: 'Atirador',
        descricao: 'Um caçador de espíritos mortos-vivos que persegue sua esposa, a purificadora Senna.'
    },
    {
        nome: 'Ornn',
        foto: '/IMG/CAMPEOES/ornn.png',
        funcao: 'Tanque',
        descricao: 'Um semideus Freljordiano da forja e metalurgia, que trabalha isolado nas profundezas das montanhas.'
    },
    {
        nome: 'Aurelion Sol',
        foto: '/IMG/CAMPEOES/aurelion-sol.png',
        funcao: 'Mago',
        descricao: 'Um dragão cósmico que cria estrelas. Ele foi enganado e escravizado pelos Targonianos.'
    },
    {
        nome: 'Riven',
        foto: '/IMG/CAMPEOES/riven.png',
        funcao: 'Lutadora',
        descricao: 'Uma ex-soldada noxiana exilada que busca redenção por seu passado violento.'
    },
    {
        nome: 'Aurora',
        foto: '/IMG/CAMPEOES/aurora.png',
        funcao: 'Maga',
        descricao: 'Uma vastaya do Freljord que pode ver e interagir com o reino espiritual e material ao mesmo tempo.'
    },
    {
        nome: 'Irelia',
        foto: '/IMG/CAMPEOES/irelia.png',
        funcao: 'Lutadora',
        descricao: 'Uma dançarina de Ionia que usa suas lâminas flutuantes para defender sua terra natal da invasão noxiana.'
    },
    {
        nome: 'Kai Sa',
        foto: '/IMG/CAMPEOES/kaisa.png',
        funcao: 'Atiradora',
        descricao: 'Uma caçadora do Vazio que se fundiu com uma criatura do Vazio para sobreviver em seu mundo.'
    },
    {
        nome: 'Lillia',
        foto: '/IMG/CAMPEOES/lillia.png',
        funcao: 'Maga',
        descricao: 'Uma tímida cerva do reino espiritual que carrega um galho de flores dos sonhos.'
    },
    {
        nome: 'Nunu e Willump',
        foto: '/IMG/CAMPEOES/nunu-willump.png',
        funcao: 'Tanque',
        descricao: 'Um menino e seu yeti que vivem uma aventura por Freljord em busca da mãe de Nunu.'
    },
    {
        nome: 'Sion',
        foto: '/IMG/CAMPEOES/sion.png',
        funcao: 'Lutador',
        descricao: 'Um morto-vivo noxiano revivido por magia, um general de guerra impiedoso que luta por sua terra natal.'
    },
    {
        nome: 'Varus',
        foto: '/IMG/CAMPEOES/varus.png',
        funcao: 'Atirador',
        descricao: 'Um Darkin aprisionado em um arco que se fundiu com dois humanos para se libertar e buscar vingança.'
    },
    {
        nome: 'Nasus',
        foto: '/IMG/CAMPEOES/nasus.png',
        funcao: 'Lutador',
        descricao: 'Um guardião da biblioteca de Shurima. Ele é um Ascendente com a aparência de um chacal.'
    },
    {
        nome: 'Darius',
        foto: '/IMG/CAMPEOES/darius.png',
        funcao: 'Lutador',
        descricao: 'O general de Noxus, que lidera as forças de sua nação para garantir sua glória e poder.'
    },
    {
        nome: 'Soraka',
        foto: '/IMG/CAMPEOES/soraka.png',
        funcao: 'Suporte',
        descricao: 'Uma criatura celestial que desceu a Runeterra para ajudar os mortais. Ela é a protetora da vida.'
    }
];

const lista = document.getElementById("campeoes-lista");

campeoes.forEach(c => {
  const card = document.createElement("div");
  card.className = "campeao-card";
  card.innerHTML = `
    <img src="${c.foto}" alt="${c.nome}">
    <p>${c.nome}</p>
  `;

  card.addEventListener("click", () => {
    localStorage.setItem("campeaoSelecionado", JSON.stringify(c));
    window.location.href = "detalhes.html";
  });

  lista.appendChild(card);
});
