/**
 * Busca um elemento da página e confirma que ele é do tipo esperado.
 * @template {HTMLElement} T
 * @param {string} id
 * @param {new () => T} tipo
 * @returns {T}
 */
export function obterElemento(id, tipo) {
  const elemento = document.getElementById(id);
  if (!(elemento instanceof tipo)) {
    throw new Error(`Elemento "${id}" não encontrado na página.`);
  }
  return elemento;
}

/**
 * Cria um elemento HTML usando textContent para evitar execução de HTML/scripts.
 * @template {keyof HTMLElementTagNameMap} K
 * @param {K} tag
 * @param {string} [classe='']
 * @param {string} [texto='']
 * @returns {HTMLElementTagNameMap[K]}
 */
export function criarElemento(tag, classe = '', texto = '') {
  const elemento = document.createElement(tag);
  if (classe) {
    elemento.className = classe;
  }
  if (texto) {
    elemento.textContent = texto;
  }
  return elemento;
}

/**
 * @param {string} texto
 * @param {string} classe
 * @param {() => void} aoClicar
 * @returns {HTMLButtonElement}
 */
export function criarBotao(texto, classe, aoClicar) {
  const botao = criarElemento('button', classe, texto);
  botao.type = 'button';
  botao.addEventListener('click', aoClicar);
  return botao;
}

/**
 * @param {string} valor
 * @param {string} texto
 * @returns {HTMLOptionElement}
 */
export function criarOpcao(valor, texto) {
  const opcao = criarElemento('option', '', texto);
  opcao.value = valor;
  return opcao;
}

/**
 * @param {HTMLElement} destino
 * @param {string} texto
 */
export function mostrarMensagem(destino, texto) {
  destino.textContent = texto;
}
