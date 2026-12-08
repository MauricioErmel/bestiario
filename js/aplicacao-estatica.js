import { CatalogoEstatico } from './catalogo-estatico.js';
import { obterElemento } from './dom.js';
import { TelaConsultaHabilidades } from './tela-consulta-habilidades.js';
import { TelaConsultaMonstros } from './tela-consulta-monstros.js';

/**
 * Controla as abas principais (Monstros e Habilidades) e o visor ampliado de imagens.
 */
export class AplicacaoEstatica {
  #abaMonstros = obterElemento('aba-monstros', HTMLButtonElement);
  #abaHabilidades = obterElemento('aba-habilidades', HTMLButtonElement);
  #visorImagem = obterElemento('visor-imagem', HTMLDialogElement);
  #imagemAmpliada = obterElemento('imagem-ampliada', HTMLImageElement);
  #legendaVisor = obterElemento('legenda-visor-imagem', HTMLElement);
  /** @type {TelaConsultaMonstros} */
  #consultaMonstros;
  /** @type {TelaConsultaHabilidades} */
  #consultaHabilidades;

  /**
   * @param {import('./tipos.js').HabilidadeEstatica[]} habilidades
   * @param {import('./tipos.js').MonstroEstatico[]} monstros
   */
  constructor(habilidades, monstros) {
    const catalogo = new CatalogoEstatico(habilidades, monstros);
    this.#consultaMonstros = new TelaConsultaMonstros(catalogo, (src, nome) =>
      this.#abrirVisorImagem(src, nome),
    );
    this.#consultaHabilidades = new TelaConsultaHabilidades(catalogo);
  }

  iniciar() {
    this.#configurarVisorImagem();

    this.#abaMonstros.addEventListener('click', () => {
      this.#ativarAba('monstros');
    });

    this.#abaHabilidades.addEventListener('click', () => {
      this.#ativarAba('habilidades');
    });

    // Abre diretamente na tela de consulta de monstros.
    this.#ativarAba('monstros');
  }

  /**
   * @param {'monstros' | 'habilidades'} aba
   */
  #ativarAba(aba) {
    if (aba === 'monstros') {
      this.#abaMonstros.setAttribute('aria-current', 'page');
      this.#abaHabilidades.removeAttribute('aria-current');
      this.#consultaHabilidades.ocultar();
      this.#consultaMonstros.mostrar();
    } else {
      this.#abaHabilidades.setAttribute('aria-current', 'page');
      this.#abaMonstros.removeAttribute('aria-current');
      this.#consultaMonstros.ocultar();
      this.#consultaHabilidades.mostrar();
    }
  }

  #configurarVisorImagem() {
    const botaoFechar = obterElemento('fechar-visor-imagem', HTMLButtonElement);
    botaoFechar.addEventListener('click', () => this.#visorImagem.close());

    this.#visorImagem.addEventListener('click', (evento) => {
      if (evento.target === this.#visorImagem) {
        this.#visorImagem.close();
      }
    });
  }

  /**
   * @param {string} src
   * @param {string} nome
   */
  #abrirVisorImagem(src, nome) {
    this.#imagemAmpliada.src = src;
    this.#imagemAmpliada.alt = `Ilustração ampliada de ${nome}`;
    this.#legendaVisor.textContent = nome;
    this.#visorImagem.showModal();
  }
}
