// Função de decoração do link ativo no header menu
const links = document.querySelectorAll(".header-menu a");

function ativarLink(link) {
  const url = window.location.href;
  const href = link.href;

  if(url.includes(href)) {
    link.classList.add("ativo");
  }
}

links.forEach(ativarLink);

// Função de ativar itens do Orçamento
const parametros = new URLSearchParams(location.search);

function ativarProduto(parametro) {
const elemento = document.getElementById(parametro);
  if(elemento) {
    elemento.checked = true;
  };
}

parametros.forEach(ativarProduto);

// Abrir e fechar perguntas frequentes
const perguntas = document.querySelectorAll(".perguntas button");

function ativarPergunta(event) {
  const pergunta = event.currentTarget;
  const controls = pergunta.getAttribute('aria-controls');
  const resposta = document.getElementById(controls);

  resposta.classList.toggle('ativo');
  const ativa = resposta.classList.contains("ativo");
  pergunta.setAttribute("aria-expanded", ativa)
};

function eventosPerguntas(pergunta) {
  pergunta.addEventListener('click', ativarPergunta);
};

perguntas.forEach(eventosPerguntas);

// Função de posição da imagem em galeria de compra de bicicletas
const galeria = document.querySelectorAll('.bicicleta-imagens img');
const galeriaContainer = document.querySelector('.bicicleta-imagens');

function trocarImagem(event) {
  const img = event.currentTarget;
  const media = window.matchMedia('(min-width: 900px)').matches;

  if(media) {
    galeriaContainer.prepend(img);
  };
}

function eventosGaleria(img) {
  img.addEventListener('click', trocarImagem);
}

galeria.forEach(eventosGaleria);

// Animação
if (window.SimpleAnime) {
  new window.SimpleAnime();
}