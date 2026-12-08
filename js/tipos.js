export const NOMES_ATRIBUTOS = /** @type {const} */ (['agilidade', 'astucia', 'espirito', 'forca', 'vigor']);
export const VALORES_DE_COMBATE = /** @type {const} */ (['movimentacao', 'aparar', 'resistencia']);
export const LISTAS_DO_MONSTRO = /** @type {const} */ ([
  'pericias',
  'vantagens',
  'complicacoes',
  'equipamento',
  'poderes',
  'milagres',
]);

export const ROTULOS_ATRIBUTOS = {
  agilidade: 'Agilidade',
  astucia: 'Astúcia',
  espirito: 'Espírito',
  forca: 'Força',
  vigor: 'Vigor',
};

export const ROTULOS_COMBATE = {
  movimentacao: 'Movimentação',
  aparar: 'Aparar',
  resistencia: 'Resistência',
};

export const ROTULOS_LISTAS = {
  pericias: 'Perícias',
  vantagens: 'Vantagens',
  complicacoes: 'Complicações',
  equipamento: 'Equipamento',
  poderes: 'Poderes',
  milagres: 'Milagres',
};

/**
 * @typedef {'agilidade' | 'astucia' | 'espirito' | 'forca' | 'vigor'} NomeAtributo
 * @typedef {'movimentacao' | 'aparar' | 'resistencia'} ValorDeCombate
 * @typedef {'pericias' | 'vantagens' | 'complicacoes' | 'equipamento' | 'poderes' | 'milagres'} ListaDoMonstro
 *
 * @typedef {Object} HabilidadeEstatica
 * @property {string} id
 * @property {string} nome
 * @property {string} regraGeral
 *
 * @typedef {Object} HabilidadeDaFicha
 * @property {string} nome
 * @property {string} texto
 * @property {string[]} refs
 *
 * @typedef {Object} MonstroEstatico
 * @property {string} id
 * @property {string} nome
 * @property {string} grupo
 * @property {string} imagem
 * @property {boolean} cartaSelvagem
 * @property {string} descricao
 * @property {string} textoGrupo
 * @property {Record<NomeAtributo, string>} atributos
 * @property {string} movimentacao
 * @property {string} aparar
 * @property {string} resistencia
 * @property {string[]} pericias
 * @property {string[]} vantagens
 * @property {string[]} complicacoes
 * @property {string[]} equipamento
 * @property {string[]} poderes
 * @property {string[]} milagres
 * @property {string} pontosDePoder
 * @property {HabilidadeDaFicha[]} habilidades
 *
 * @typedef {Object} MonstroResumoEstatico
 * @property {string} id
 * @property {string} nome
 * @property {string} grupo
 * @property {string} imagem
 * @property {boolean} cartaSelvagem
 *
 * @typedef {MonstroEstatico & { regras: HabilidadeEstatica[] }} FichaMonstroEstatico
 *
 * @typedef {Object} FiltrosMonstro
 * @property {string} [busca]
 * @property {string} [habilidade]
 * @property {string} [grupo]
 * @property {boolean} [cartaSelvagem]
 */
