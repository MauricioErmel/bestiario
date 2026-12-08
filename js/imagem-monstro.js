import { criarElemento } from './dom.js';

export const CAMINHO_FALLBACK = './monster-pictures/fallback.svg';

/** Guarda na sessão os caminhos que não existem ainda para evitar requisições 404 repetidas. */
const caminhosAusentes = new Set();

/**
 * Converte caminhos iniciados por "/" (ex.: "/monster-pictures/orc.webp") em caminhos
 * relativos ("./monster-pictures/orc.webp"), funcionando localmente e no GitHub Pages.
 * @param {string | undefined | null} caminho
 * @returns {string}
 */
export function resolverCaminhoImagem(caminho) {
  const limpo = (caminho ?? '').trim();
  if (!limpo) {
    return CAMINHO_FALLBACK;
  }
  if (/^(https?:\/\/|data:|blob:|\.\.?\/)/i.test(limpo)) {
    return limpo;
  }
  if (limpo.startsWith('/')) {
    return `.${limpo}`;
  }
  return `./${limpo}`;
}

/**
 * Cria a miniatura do monstro para a lista lateral, caindo para o fallback se o arquivo não existir.
 * @param {{ imagem: string }} monstro
 * @returns {HTMLImageElement}
 */
export function criarMiniatura(monstro) {
  const resolvido = resolverCaminhoImagem(monstro.imagem);
  const usarFallbackDireto = resolvido === CAMINHO_FALLBACK || caminhosAusentes.has(resolvido);

  const img = criarElemento('img', 'miniatura');
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';

  if (usarFallbackDireto) {
    img.src = CAMINHO_FALLBACK;
    return img;
  }

  img.addEventListener(
    'error',
    () => {
      caminhosAusentes.add(resolvido);
      img.src = CAMINHO_FALLBACK;
    },
    { once: true },
  );
  img.src = resolvido;
  return img;
}

/**
 * Cria a área de destaque da imagem no topo da ficha, permitindo ampliar quando houver arte própria.
 * @param {{ nome: string, imagem: string }} monstro
 * @param {(src: string, nome: string) => void} [aoAmpliar]
 * @returns {HTMLElement}
 */
export function criarDestaqueImagem(monstro, aoAmpliar) {
  const resolvido = resolverCaminhoImagem(monstro.imagem);
  const jaSabemosQueFalta = resolvido === CAMINHO_FALLBACK || caminhosAusentes.has(resolvido);

  const moldura = criarElemento('figure', 'moldura-imagem-ficha');
  const img = criarElemento('img', 'imagem-ficha');
  img.alt = `Ilustração de ${monstro.nome}`;
  img.decoding = 'async';

  const avisoAmpliar = criarElemento('span', 'aviso-ampliar', 'Ampliar imagem');
  moldura.append(img, avisoAmpliar);

  let ehFallback = jaSabemosQueFalta;

  const aplicarModoFallback = () => {
    ehFallback = true;
    moldura.classList.add('moldura-fallback');
    moldura.classList.remove('moldura-clicavel');
    moldura.removeAttribute('role');
    moldura.removeAttribute('tabindex');
    moldura.removeAttribute('aria-label');
    img.alt = `Sem ilustração cadastrada para ${monstro.nome}`;
    img.src = CAMINHO_FALLBACK;
  };

  const ativarAmpliacao = () => {
    if (!aoAmpliar || ehFallback) {
      return;
    }
    moldura.classList.add('moldura-clicavel');
    moldura.setAttribute('role', 'button');
    moldura.tabIndex = 0;
    moldura.setAttribute('aria-label', `Ampliar ilustração de ${monstro.nome}`);
  };

  moldura.addEventListener('click', () => {
    if (!ehFallback && aoAmpliar) {
      aoAmpliar(img.currentSrc || resolvido, monstro.nome);
    }
  });

  moldura.addEventListener('keydown', (evento) => {
    if (!ehFallback && aoAmpliar && (evento.key === 'Enter' || evento.key === ' ')) {
      evento.preventDefault();
      aoAmpliar(img.currentSrc || resolvido, monstro.nome);
    }
  });

  if (jaSabemosQueFalta) {
    aplicarModoFallback();
    return moldura;
  }

  img.addEventListener(
    'error',
    () => {
      caminhosAusentes.add(resolvido);
      aplicarModoFallback();
    },
    { once: true },
  );

  img.addEventListener(
    'load',
    () => {
      if (!ehFallback) {
        ativarAmpliacao();
      }
    },
    { once: true },
  );

  img.src = resolvido;
  return moldura;
}
