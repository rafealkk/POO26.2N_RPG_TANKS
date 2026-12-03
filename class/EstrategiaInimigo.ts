import type { Tanque } from "./Tanque.ts";
import { REGRAS_COMBATE as R } from "./RegrasCombate.ts";

/** Decide ações possíveis; a batalha continua responsável por executá-las. */
export class EstrategiaInimigo {
    private chanceMovimentoInimigo = 0.4;
    private limiteVidaReparoInimigo = 0.4;

    public deveReparar(tanque: Tanque): boolean {
        return tanque.vida <= tanque.vidaMaxima * this.limiteVidaReparoInimigo && tanque.reparo > 0;
    }

    public deveMovimentar(tanque: Tanque): boolean {
        return Math.random() < this.chanceMovimentoInimigo && tanque.combustivel >= R.custoMovimento;
    }

    public podeCarregar(tanque: Tanque): boolean {
        return tanque.culatra === 0 && tanque.municao > 0 && tanque.combustivel >= R.custoCarregamento;
    }

    public podeDisparar(tanque: Tanque): boolean {
        return tanque.culatra === 1 && tanque.combustivel >= R.custoDisparo;
    }
}
