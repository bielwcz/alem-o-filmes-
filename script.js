// script.js
const filmes = {
  genero1: [ // AVENTURA
    
    { 
      nome: 'Detona Ralph', 
      imagem: 'ralph.jpg', 
      classificacao: 'Livre', 
      ano: 2012, 
      duracao: '1h 41min', 
      sinopse: 'Ralph tenta provar que pode ser um herói, mas acaba libertando um inimigo mortal que ameaça todos os jogos do fliperama. Sua única esperança é Vanellope, uma jovem falha de um jogo de corrida.', 
      trailer: 'linkdetonaralph' 
    },

    { 
      nome: 'O Rei Leão', 
      imagem: 'rei-leao.jpg', 
      classificacao: '10', 
      ano: 1994, 
      duracao: '1h 28min', 
      sinopse: 'Após a morte de seu pai, Simba foge tomado pela culpa. Com novos amigos, ele descobre seu propósito e retorna para assumir seu lugar como rei.', 
      trailer: 'linkreileao' 
    },

    { 
      nome: 'Cruella', 
      imagem: 'cruella.jpg', 
      classificacao: '12', 
      ano: 2021, 
      duracao: '2h 14min', 
      sinopse: 'Estella é criativa e rebelde e acaba enfrentando a poderosa Baronesa, descobrindo verdades que a transformam na icônica Cruella.', 
      trailer: 'linkcruella' 
    },

    { 
      nome: 'Pantera Negra: Wakanda Para Sempre', 
      imagem: 'wakanda.jpg', 
      classificacao: '14', 
      ano: 2022, 
      duracao: '2h 41min', 
      sinopse: 'Após uma perda traumática, T’Challa enfrenta desafios que ameaçam Wakanda e o mundo. Para proteger seu povo, ele precisa despertar o poder da Pantera Negra.', 
      trailer: 'linkwakanda' 
    },

    { 
      nome: 'Mickey 17', 
      imagem: 'mickey17.jpg', 
      classificacao: '16', 
      ano: 2024, 
      duracao: '2h 0min', 
      sinopse: 'Mickey 17 é um trabalhador descartável enviado para colonizar Niflheim. Cada vez que morre, um novo corpo é regenerado com suas memórias.', 
      trailer: 'linkmickey17' 
    }
  ],

  genero2: [ // ANIMAÇÃO

    { 
      nome: 'Procurando Nemo', 
      imagem: 'nemo.jpg', 
      classificacao: 'Livre', 
      ano: 2003, 
      duracao: '1h 40min', 
      sinopse: 'Nemo é capturado e seu pai, Marlin, inicia uma jornada emocionante ao lado da esquecida Dory para encontrá-lo.', 
      trailer: 'linknemo' 
    },

    { 
      nome: 'Meu Malvado Favorito 4', 
      imagem: 'meu-maldado-4.jpg', 
      classificacao: '10', 
      ano: 2024, 
      duracao: '1h 35min', 
      sinopse: 'Gru enfrenta um novo inimigo e precisa proteger sua família, incluindo o pequeno Gru Jr., que adora aprontar com o pai.', 
      trailer: 'linkmmf4' 
    },

    { 
      nome: 'O Rapaz e o Monstro', 
      imagem: 'rapaz-monstro.jpg', 
      classificacao: '12', 
      ano: 2015, 
      duracao: '1h 59min', 
      sinopse: 'Um garoto solitário torna-se aprendiz de um poderoso Bakemono em um mundo paralelo, iniciando uma jornada de autodescoberta.', 
      trailer: 'linkrapazmonstro' 
    },

    { 
      nome: 'Akira', 
      imagem: 'akira.jpg', 
      classificacao: '14', 
      ano: 1988, 
      duracao: '2h 4min', 
      sinopse: 'Neo-Tóquio vive em caos quando Tetsuo desenvolve poderes devastadores, sendo comparado à lenda do explosivo Akira.', 
      trailer: 'linkakira' 
    },

    { 
      nome: 'Festa da Salsicha', 
      imagem: 'festa-salsicha.jpg', 
      classificacao: '16', 
      ano: 2016, 
      duracao: '1h 29min', 
      sinopse: 'Uma salsicha descobre que o destino dos alimentos é serem devorados e lidera uma revolução para alertar a todos.', 
      trailer: 'linksalsicha' 
    }
  ],

  genero3: [ // DRAMA

    { 
      nome: 'Lilo & Stitch', 
      imagem: 'lilo-stitch.jpg', 
      classificacao: 'Livre', 
      ano: 2002, 
      duracao: '1h 25min', 
      sinopse: 'Lilo, uma garota havaiana, forma uma tocante amizade com Stitch, um perigoso experimento alienígena.', 
      trailer: 'linklilostitch' 
    },

    { 
      nome: 'A Árvore da Vida', 
      imagem: 'arvore-vida.jpg', 
      classificacao: '10', 
      ano: 2011, 
      duracao: '2h 18min', 
      sinopse: 'Um olhar profundo sobre a relação entre pai e filho, explorando a vida desde o Big Bang até o fim dos tempos.', 
      trailer: 'linkarvorevida' 
    },

    { 
      nome: 'A Fera do Mar', 
      imagem: 'fera-mar.jpg', 
      classificacao: '12', 
      ano: 2000, 
      duracao: '1h 35min', 
      sinopse: 'Misteriosos desaparecimentos levam um biólogo marinho a crer que uma lula gigante habita as profundezas de Graves Point.', 
      trailer: 'linkferamar' 
    },

    { 
      nome: 'Memórias de um Esclerosado', 
      imagem: 'esclerosado.jpg', 
      classificacao: '14', 
      ano: 2021, 
      duracao: '1h 30min', 
      sinopse: 'O cartunista Rafael Corrêa enfrenta a esclerose múltipla e revisita memórias marcantes enquanto busca compreender sua doença.', 
      trailer: 'linkesclerosado' 
    },

    { 
      nome: 'Seu Nome Gravado em Mim', 
      imagem: 'nome-gravado.jpg', 
      classificacao: '16', 
      ano: 2020, 
      duracao: '1h 54min', 
      sinopse: 'Após o fim da lei marcial em Taiwan, Jia-han e Birdy se apaixonam, mas enfrentam preconceito e pressão familiar.', 
      trailer: 'linknomegravado' 
    }
  ]
};


let idadeUsuario = 0;

function inserirNome() {
  let nomeUsuario = prompt("Qual o seu nome?");
  let elemento = document.querySelector("#nome-usuario");
  elemento.textContent = `Olá, ${nomeUsuario}! Espero te ajudar a escolher um filme!`;
}

function validarIdade() {
  const input = document.getElementById('idade');
  idadeUsuario = parseInt(input.value);
  if (!isNaN(idadeUsuario) && idadeUsuario >= 0) {
    document.getElementById('menu-generos').classList.remove('oculto');
  } else {
    alert('Por favor, digite uma idade válida.');
  }
}

function mostrarFilmes(genero) {
  const container = document.getElementById('conteudo-filmes');
  container.innerHTML = '';

  filmes[genero].forEach(filme => {
    if (verificarClassificacao(filme.classificacao)) {
      const div = document.createElement('div');
      div.classList.add('filme');

      div.innerHTML = `
        <h2>${filme.nome}</h2>
        <img src="${filme.imagem}" alt="${filme.nome}" />
        <p><strong>Classificação:</strong> ${filme.classificacao} anos</p>
        <p><strong>Ano:</strong> ${filme.ano}</p>
        <p><strong>Duração:</strong> ${filme.duracao}</p>
        <p><strong>Sinopse:</strong> ${filme.sinopse}</p>

        <iframe 
          src="https://www.youtube.com/embed/${filme.trailer}"
          allowfullscreen>
        </iframe>
      `;

      container.appendChild(div);
    }
  });
}

function verificarClassificacao(classificacao) {
  if (classificacao === 'Livre') return true;
  return idadeUsuario >= parseInt(classificacao);
}

inserirNome();


