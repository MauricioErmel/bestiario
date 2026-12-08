import { HABILIDADES } from '../dados/habilidades.js';
import { MONSTROS } from '../dados/monstros.js';
import { AplicacaoEstatica } from './aplicacao-estatica.js';

const aplicacao = new AplicacaoEstatica(HABILIDADES, MONSTROS);
aplicacao.iniciar();
