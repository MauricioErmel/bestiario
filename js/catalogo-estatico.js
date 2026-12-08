/**
 * Normaliza textos ignorando maiúsculas, acentos e espaços repetidos,
 * reproduzindo o mesmo comportamento das buscas no MongoDB.
 * @param {string} texto
 * @returns {string}
 */
export function normalizarTexto(texto) {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Catálogo em memória de monstros e habilidades especiais.
 */
export class CatalogoEstatico {
  /** @type {import('./tipos.js').HabilidadeEstatica[]} */
  #habilidades;
  /** @type {Map<string, import('./tipos.js').HabilidadeEstatica>} */
  #habilidadesPorId;
  /** @type {Array<{ item: import('./tipos.js').HabilidadeEstatica, nomeNormalizado: string }>} */
  #indiceHabilidades;
  /** @type {Map<string, import('./tipos.js').MonstroEstatico>} */
  #monstrosPorId;
  /** @type {Array<{ item: import('./tipos.js').MonstroEstatico, nomeNormalizado: string, grupoNormalizado: string }>} */
  #indiceMonstros;

  /**
   * @param {import('./tipos.js').HabilidadeEstatica[]} habilidades
   * @param {import('./tipos.js').MonstroEstatico[]} monstros
   */
  constructor(habilidades, monstros) {
    this.#indiceHabilidades = habilidades
      .map((item) => ({ item, nomeNormalizado: normalizarTexto(item.nome) }))
      .sort((a, b) => (a.nomeNormalizado < b.nomeNormalizado ? -1 : a.nomeNormalizado > b.nomeNormalizado ? 1 : 0));

    this.#habilidades = this.#indiceHabilidades.map(({ item }) => item);
    this.#habilidadesPorId = new Map(this.#habilidades.map((h) => [h.id, h]));

    this.#indiceMonstros = monstros
      .map((item) => ({
        item,
        nomeNormalizado: normalizarTexto(item.nome),
        grupoNormalizado: normalizarTexto(item.grupo ?? ''),
      }))
      .sort((a, b) => {
        if (a.nomeNormalizado !== b.nomeNormalizado) {
          return a.nomeNormalizado < b.nomeNormalizado ? -1 : 1;
        }
        return a.grupoNormalizado < b.grupoNormalizado ? -1 : a.grupoNormalizado > b.grupoNormalizado ? 1 : 0;
      });

    this.#monstrosPorId = new Map(this.#indiceMonstros.map(({ item }) => [item.id, item]));
  }

  /**
   * @param {string} [busca]
   * @returns {import('./tipos.js').HabilidadeEstatica[]}
   */
  listarHabilidades(busca) {
    const termo = normalizarTexto(busca ?? '');
    if (!termo) {
      return [...this.#habilidades];
    }
    return this.#indiceHabilidades
      .filter(({ nomeNormalizado }) => nomeNormalizado.includes(termo))
      .map(({ item }) => item);
  }

  /**
   * @param {string} id
   * @returns {import('./tipos.js').HabilidadeEstatica | null}
   */
  obterHabilidade(id) {
    return this.#habilidadesPorId.get(id) ?? null;
  }

  /**
   * @returns {string[]}
   */
  listarGrupos() {
    /** @type {Map<string, string>} */
    const grupos = new Map();
    for (const { item, grupoNormalizado } of this.#indiceMonstros) {
      if (!grupoNormalizado) {
        continue;
      }
      const atual = grupos.get(grupoNormalizado);
      if (atual === undefined || item.grupo < atual) {
        grupos.set(grupoNormalizado, item.grupo);
      }
    }
    return [...grupos.entries()]
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([, grupo]) => grupo);
  }

  /**
   * @param {import('./tipos.js').FiltrosMonstro} [filtros={}]
   * @returns {import('./tipos.js').MonstroResumoEstatico[]}
   */
  listarMonstros(filtros = {}) {
    const busca = normalizarTexto(filtros.busca ?? '');
    const grupo = normalizarTexto(filtros.grupo ?? '');

    return this.#indiceMonstros
      .filter(({ item, nomeNormalizado, grupoNormalizado }) => {
        if (busca && !nomeNormalizado.includes(busca)) {
          return false;
        }
        if (grupo && grupoNormalizado !== grupo) {
          return false;
        }
        if (filtros.cartaSelvagem !== undefined && item.cartaSelvagem !== filtros.cartaSelvagem) {
          return false;
        }
        if (filtros.habilidade && !item.habilidades.some((hab) => hab.refs.includes(filtros.habilidade ?? ''))) {
          return false;
        }
        return true;
      })
      .map(({ item }) => ({
        id: item.id,
        nome: item.nome,
        grupo: item.grupo,
        imagem: item.imagem,
        cartaSelvagem: item.cartaSelvagem,
      }));
  }

  /**
   * @param {string} id
   * @returns {import('./tipos.js').FichaMonstroEstatico | null}
   */
  obterFicha(id) {
    const monstro = this.#monstrosPorId.get(id);
    if (!monstro) {
      return null;
    }

    /** @type {Map<string, import('./tipos.js').HabilidadeEstatica>} */
    const regrasMap = new Map();
    for (const hab of monstro.habilidades) {
      for (const ref of hab.refs) {
        const regra = this.#habilidadesPorId.get(ref);
        if (regra) {
          regrasMap.set(regra.id, regra);
        }
      }
    }

    return {
      ...monstro,
      regras: [...regrasMap.values()],
    };
  }
}
