import { Tanque } from "./Tanque.ts";


export class EstrategiaInimigo {
    private readonly chanceMovimentoInimigo = 0.5;
    private readonly limiteVidaReparoInimigo = 0.4;

    public deveReparar(tanque: Tanque): boolean {
        return tanque.vida <= tanque.vidaMaxima * this.limiteVidaReparoInimigo && tanque.podeExecutar("reparar");
    }

    public deveMovimentar(tanque: Tanque): boolean {
        return Math.random() < this.chanceMovimentoInimigo && tanque.podeExecutar("movimentar");
    }
}
