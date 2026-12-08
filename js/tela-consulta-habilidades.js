import { criarBotao, criarElemento, mostrarMensagem, obterElemento } from './dom.js';

const LARGURA_MOBILE_PX = 860;

/**
 * Tela de consulta de habilidades especiais em memória com suporte a mobile e desktop.
 */
export class TelaConsultaHabilidades {
  #tela = obterElemento('tela-consulta-habilidades', HTMLElement);
  #campoBusca = obterElemento('busca-habilidades', HTMLInputElement);
  #lista = obterElemento('lista-habilidades', HTMLUListElement);
  #mensagemLista = obterElemento('mensagem-lista-habilidades', HTMLElement);
  #placeholder = obterElemento('placeholder-habilidade', HTMLElement);
  #detalhes = obterElemento('habilidade-aberta', HTMLElement);
  #nomeAberto = obterElemento('nome-habilidade-aberta', HTMLElement);
  #regraAberta = obterElemento('regra-habilidade-aberta', HTMLElement);
  #botaoVoltarMobile = obterElemento('voltar-lista-habilidades', HTMLButtonElement);
  /** @type {import('./catalogo-estatico.js').CatalogoEstatico} */
  #catalogo;
  /** @type {string | undefined} */
  #idAberto;
  #rolagemListaSalva = 0;

  /**
   * @param {import('./catalogo-estatico.js').CatalogoEstatico} catalogo
   */
  constructor(catalogo) {
    this.#catalogo = catalogo;
    this.#campoBusca.addEventListener('input', () => this.#atualizarLista());
    this.#botaoVoltarMobile.addEventListener('click', () => this.voltarParaListaMobile());
  }

  mostrar() {
    this.#tela.hidden = false;
    if (this.#lista.childElementCount === 0) {
      this.#atualizarLista();
    }
  }

  ocultar() {
    this.#tela.hidden = true;
  }

  voltarParaListaMobile() {
    this.#tela.dataset.visaoMobile = 'lista';
    window.scrollTo({ top: this.#rolagemListaSalva, behavior: 'instant' });
  }

  #atualizarLista() {
    const busca = this.#campoBusca.value.trim();
    const habilidades = this.#catalogo.listarHabilidades(busca);

    const itens = habilidades.map((habilidade) => {
      const botao = criarBotao(habilidade.nome, 'item-lista', () => this.#abrirHabilidade(habilidade.id));
      botao.dataset.id = habilidade.id;
      const item = criarElemento('li');
      item.append(botao);
      return item;
    });

    this.#lista.replaceChildren(...itens);
    this.#marcarHabilidadeAberta();

    const quantidade =
      habilidades.length === 1 ? '1 habilidade' : `${habilidades.length} habilidades`;
    const vazia = busca ? 'Nenhuma habilidade encontrada.' : 'O catálogo está vazio.';
    mostrarMensagem(this.#mensagemLista, habilidades.length > 0 ? quantidade : vazia);
  }

  /**
   * @param {string} id
   */
  #abrirHabilidade(id) {
    const habilidade = this.#catalogo.obterHabilidade(id);
    if (!habilidade) {
      return;
    }

    if (window.innerWidth <= LARGURA_MOBILE_PX && this.#tela.dataset.visaoMobile === 'lista') {
      this.#rolagemListaSalva = window.scrollY;
    }

    this.#idAberto = habilidade.id;
    this.#nomeAberto.textContent = habilidade.nome;
    this.#regraAberta.textContent = habilidade.regraGeral;
    this.#placeholder.hidden = true;
    this.#detalhes.hidden = false;
    this.#tela.dataset.visaoMobile = 'detalhe';
    this.#marcarHabilidadeAberta();

    if (window.innerWidth <= LARGURA_MOBILE_PX) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  #marcarHabilidadeAberta() {
    this.#lista.querySelectorAll('button').forEach((botao) => {
      if (this.#idAberto && botao.dataset.id === this.#idAberto) {
        botao.setAttribute('aria-current', 'true');
      } else {
        botao.removeAttribute('aria-current');
      }
    });
  }
}
