import { criarBotao, criarElemento, criarOpcao, mostrarMensagem, obterElemento } from './dom.js';
import { VisaoFicha } from './ficha-monstro.js';
import { criarMiniatura } from './imagem-monstro.js';

const LARGURA_MOBILE_PX = 860;

/**
 * Tela de consulta de monstros em memória com suporte a layout lado a lado no desktop
 * e navegação lista <-> detalhe no celular.
 */
export class TelaConsultaMonstros {
  #tela = obterElemento('tela-consulta-monstros', HTMLElement);
  #formularioFiltros = obterElemento('filtros-monstros', HTMLFormElement);
  #painelFiltros = obterElemento('painel-filtros', HTMLDetailsElement);
  #resumoFiltros = obterElemento('resumo-filtros', HTMLElement);
  #campoBusca = obterElemento('busca-monstros', HTMLInputElement);
  #filtroHabilidade = obterElemento('filtro-habilidade', HTMLSelectElement);
  #filtroGrupo = obterElemento('filtro-grupo', HTMLSelectElement);
  #filtroCarta = obterElemento('filtro-carta', HTMLSelectElement);
  #lista = obterElemento('lista-monstros', HTMLUListElement);
  #mensagemLista = obterElemento('mensagem-lista-monstros', HTMLElement);
  #placeholder = obterElemento('placeholder-monstro', HTMLElement);
  #areaFicha = obterElemento('monstro-aberto', HTMLElement);
  #botaoVoltarMobile = obterElemento('voltar-lista-monstros', HTMLButtonElement);
  /** @type {import('./catalogo-estatico.js').CatalogoEstatico} */
  #catalogo;
  /** @type {VisaoFicha} */
  #ficha;
  /** @type {string | undefined} */
  #idAberto;
  #rolagemListaSalva = 0;

  /**
   * @param {import('./catalogo-estatico.js').CatalogoEstatico} catalogo
   * @param {(src: string, nome: string) => void} aoAmpliarImagem
   */
  constructor(catalogo, aoAmpliarImagem) {
    this.#catalogo = catalogo;
    this.#ficha = new VisaoFicha(obterElemento('ficha-monstro', HTMLElement), aoAmpliarImagem);

    this.#ajustarPainelFiltrosInicial();
    this.#preencherOpcoesDeFiltro();

    this.#formularioFiltros.addEventListener('submit', (evento) => evento.preventDefault());
    this.#campoBusca.addEventListener('input', () => this.#atualizarLista());
    for (const seletor of [this.#filtroHabilidade, this.#filtroGrupo, this.#filtroCarta]) {
      seletor.addEventListener('change', () => this.#atualizarLista());
    }

    obterElemento('limpar-filtros', HTMLButtonElement).addEventListener('click', () => {
      this.#formularioFiltros.reset();
      this.#atualizarLista();
    });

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

  #ajustarPainelFiltrosInicial() {
    if (window.innerWidth <= LARGURA_MOBILE_PX) {
      this.#painelFiltros.open = false;
    }
  }

  #preencherOpcoesDeFiltro() {
    const habilidades = this.#catalogo.listarHabilidades();
    const grupos = this.#catalogo.listarGrupos();

    this.#filtroHabilidade.replaceChildren(
      this.#filtroHabilidade.options[0],
      ...habilidades.map(({ id, nome }) => criarOpcao(id, nome)),
    );
    this.#filtroGrupo.replaceChildren(
      this.#filtroGrupo.options[0],
      ...grupos.map((grupo) => criarOpcao(grupo, grupo)),
    );
  }

  /**
   * @returns {import('./tipos.js').FiltrosMonstro}
   */
  #lerFiltros() {
    return {
      busca: this.#campoBusca.value.trim() || undefined,
      habilidade: this.#filtroHabilidade.value || undefined,
      grupo: this.#filtroGrupo.value || undefined,
      cartaSelvagem: this.#filtroCarta.value ? this.#filtroCarta.value === 'sim' : undefined,
    };
  }

  #atualizarResumoFiltros() {
    const extrasAtivos = [this.#filtroHabilidade.value, this.#filtroGrupo.value, this.#filtroCarta.value].filter(
      Boolean,
    ).length;
    this.#resumoFiltros.textContent =
      extrasAtivos > 0
        ? `Filtros (${extrasAtivos} ${extrasAtivos === 1 ? 'ativo' : 'ativos'})`
        : 'Filtros';
  }

  #atualizarLista() {
    const filtros = this.#lerFiltros();
    this.#atualizarResumoFiltros();

    const monstros = this.#catalogo.listarMonstros(filtros);
    this.#renderizarLista(monstros);

    const filtrando = Object.values(filtros).some((valor) => valor !== undefined);
    const quantidade = monstros.length === 1 ? '1 monstro' : `${monstros.length} monstros`;
    const vazia = filtrando ? 'Nenhum monstro encontrado.' : 'Não há monstros cadastrados na versão estática.';
    mostrarMensagem(this.#mensagemLista, monstros.length > 0 ? quantidade : vazia);
  }

  /**
   * @param {import('./tipos.js').MonstroResumoEstatico[]} monstros
   */
  #renderizarLista(monstros) {
    const itens = monstros.map((monstro) => {
      const botao = criarBotao('', 'item-lista item-monstro', () => this.#abrirFicha(monstro.id));
      botao.dataset.id = monstro.id;

      const textos = criarElemento('span');
      textos.append(criarElemento('span', 'nome-item', monstro.nome));

      if (monstro.grupo || monstro.cartaSelvagem) {
        const subtitulo = criarElemento('span', 'linha-subtitulo-item');
        if (monstro.cartaSelvagem) {
          subtitulo.append(criarElemento('span', 'estrela-carta', '★ Carta Selvagem'));
        }
        if (monstro.grupo) {
          subtitulo.append(criarElemento('span', 'grupo-item', monstro.grupo));
        }
        textos.append(subtitulo);
      }

      botao.append(criarMiniatura(monstro), textos);

      const item = criarElemento('li');
      item.append(botao);
      return item;
    });

    this.#lista.replaceChildren(...itens);
    this.#marcarMonstroAberto();
  }

  /**
   * @param {string} id
   */
  #abrirFicha(id) {
    const ficha = this.#catalogo.obterFicha(id);
    if (!ficha) {
      return;
    }

    if (window.innerWidth <= LARGURA_MOBILE_PX && this.#tela.dataset.visaoMobile === 'lista') {
      this.#rolagemListaSalva = window.scrollY;
    }

    this.#idAberto = ficha.id;
    this.#ficha.mostrar(ficha);
    this.#placeholder.hidden = true;
    this.#areaFicha.hidden = false;
    this.#tela.dataset.visaoMobile = 'detalhe';
    this.#marcarMonstroAberto();

    if (window.innerWidth <= LARGURA_MOBILE_PX) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  #marcarMonstroAberto() {
    this.#lista.querySelectorAll('button').forEach((botao) => {
      if (this.#idAberto && botao.dataset.id === this.#idAberto) {
        botao.setAttribute('aria-current', 'true');
      } else {
        botao.removeAttribute('aria-current');
      }
    });
  }
}
