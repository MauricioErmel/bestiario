import { criarBotao, criarElemento } from './dom.js';
import { criarDestaqueImagem } from './imagem-monstro.js';
import {
  LISTAS_DO_MONSTRO,
  NOMES_ATRIBUTOS,
  ROTULOS_ATRIBUTOS,
  ROTULOS_COMBATE,
  ROTULOS_LISTAS,
  VALORES_DE_COMBATE,
} from './tipos.js';

/**
 * Monta os elementos visuais da ficha do monstro, destacando a ilustração,
 * os cartões de estatísticas e as regras gerais expansíveis.
 */
export class VisaoFicha {
  /** @type {HTMLElement} */
  #area;
  /** @type {((src: string, nome: string) => void) | undefined} */
  #aoAmpliarImagem;

  /**
   * @param {HTMLElement} area
   * @param {(src: string, nome: string) => void} [aoAmpliarImagem]
   */
  constructor(area, aoAmpliarImagem) {
    this.#area = area;
    this.#aoAmpliarImagem = aoAmpliarImagem;
  }

  limpar() {
    this.#area.replaceChildren();
  }

  /**
   * @param {import('./tipos.js').FichaMonstroEstatico} ficha
   */
  mostrar(ficha) {
    /** @type {Array<[string, string]>} */
    const listas = LISTAS_DO_MONSTRO.map((lista) => [ROTULOS_LISTAS[lista], ficha[lista].join(', ')]);

    this.#area.replaceChildren(
      this.#criarCabecalho(ficha),
      criarDestaqueImagem(ficha, this.#aoAmpliarImagem),
      this.#criarGradeEstatisticas(
        'grade-estatisticas',
        NOMES_ATRIBUTOS.map((nome) => [ROTULOS_ATRIBUTOS[nome], ficha.atributos[nome]]),
      ),
      this.#criarGradeEstatisticas(
        'grade-estatisticas grade-combate',
        VALORES_DE_COMBATE.map((valor) => [ROTULOS_COMBATE[valor], ficha[valor]]),
      ),
      ...this.#criarDadosEmLista([...listas, ['Pontos de Poder', ficha.pontosDePoder]]),
      ...this.#criarHabilidades(ficha),
      ...this.#criarTexto('Descrição', ficha.descricao),
      ...this.#criarTexto('Texto do grupo', ficha.textoGrupo),
    );
  }

  /**
   * @param {import('./tipos.js').FichaMonstroEstatico} ficha
   * @returns {HTMLElement}
   */
  #criarCabecalho(ficha) {
    const cabecalho = criarElemento('header', 'cabecalho-ficha');
    const linhaTitulo = criarElemento('div', 'linha-titulo-ficha');
    linhaTitulo.append(criarElemento('h3', 'nome-ficha', ficha.nome));
    cabecalho.append(linhaTitulo);

    const etiquetas = criarElemento('div', 'etiquetas-ficha');
    if (ficha.cartaSelvagem) {
      etiquetas.append(criarElemento('span', 'etiqueta etiqueta-carta-selvagem', '★ Carta Selvagem'));
    } else {
      etiquetas.append(criarElemento('span', 'etiqueta', 'Extra'));
    }
    if (ficha.grupo) {
      etiquetas.append(criarElemento('span', 'etiqueta', `Grupo: ${ficha.grupo}`));
    }
    cabecalho.append(etiquetas);
    return cabecalho;
  }

  /**
   * @param {string} classe
   * @param {Array<[string, string]>} linhas
   * @returns {HTMLElement}
   */
  #criarGradeEstatisticas(classe, linhas) {
    const grade = criarElemento('dl', classe);
    for (const [rotulo, valor] of linhas) {
      if (valor) {
        const cartao = criarElemento('div', 'cartao-estatistica');
        cartao.append(criarElemento('dt', '', rotulo), criarElemento('dd', '', valor));
        grade.append(cartao);
      }
    }
    return grade;
  }

  /**
   * @param {Array<[string, string]>} linhas
   * @returns {HTMLElement[]}
   */
  #criarDadosEmLista(linhas) {
    const preenchidas = linhas.filter(([, valor]) => Boolean(valor));
    if (preenchidas.length === 0) {
      return [];
    }
    const dados = criarElemento('dl', 'dados-em-lista');
    for (const [rotulo, valor] of preenchidas) {
      const linha = criarElemento('div');
      linha.append(criarElemento('dt', '', rotulo), criarElemento('dd', '', valor));
      dados.append(linha);
    }
    return [dados];
  }

  /**
   * @param {string} titulo
   * @param {string} texto
   * @returns {HTMLElement[]}
   */
  #criarTexto(titulo, texto) {
    return texto
      ? [criarElemento('h4', 'titulo-bloco-ficha', titulo), criarElemento('p', 'texto-regra', texto)]
      : [];
  }

  /**
   * @param {import('./tipos.js').FichaMonstroEstatico} ficha
   * @returns {HTMLElement[]}
   */
  #criarHabilidades(ficha) {
    if (ficha.habilidades.length === 0) {
      return [];
    }
    const regras = new Map(ficha.regras.map((regra) => [regra.id, regra]));
    const lista = criarElemento('ul', 'habilidades-ficha');
    lista.append(
      ...ficha.habilidades.map((habilidade, posicao) => this.#criarHabilidade(habilidade, posicao, regras)),
    );
    return [criarElemento('h4', 'titulo-bloco-ficha', 'Habilidades especiais'), lista];
  }

  /**
   * @param {import('./tipos.js').HabilidadeDaFicha} habilidade
   * @param {number} posicao
   * @param {Map<string, import('./tipos.js').HabilidadeEstatica>} regras
   * @returns {HTMLElement}
   */
  #criarHabilidade(habilidade, posicao, regras) {
    const item = criarElemento('li');
    const ligadas = habilidade.refs
      .map((id) => regras.get(id))
      .filter(/** @returns {regra is import('./tipos.js').HabilidadeEstatica} */ (regra) => regra !== undefined);
    const texto = habilidade.texto ? [criarElemento('p', 'texto-regra', habilidade.texto)] : [];

    if (ligadas.length === 0) {
      item.append(criarElemento('strong', '', habilidade.nome), ...texto);
      return item;
    }

    const areaRegras = criarElemento('div', 'regras-gerais');
    areaRegras.id = `regras-ficha-${posicao}`;
    areaRegras.hidden = true;
    for (const { nome, regraGeral } of ligadas) {
      areaRegras.append(
        criarElemento('p', 'nome-regra', `Regra geral: ${nome}`),
        criarElemento('p', 'texto-regra', regraGeral),
      );
    }

    const botao = criarBotao(habilidade.nome, 'botao-regra', () => {
      areaRegras.hidden = !areaRegras.hidden;
      botao.setAttribute('aria-expanded', String(!areaRegras.hidden));
    });
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-controls', areaRegras.id);
    item.append(botao, ...texto, areaRegras);
    return item;
  }
}
