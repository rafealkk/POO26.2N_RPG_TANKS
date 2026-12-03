import { Tanque } from "./Tanque.ts";

export class TanqueLeve extends Tanque {
    constructor(modelo: "M2") {
        super(modelo);
        this._classe = "Leve";
        this._vidaMaxima = 65;
        this._vida = this._vidaMaxima;
        this._reparo = 4;
        this._ataque = 30;
        this._chanceAcerto = 95;
    }

    public override receberDano(dano: number): void {
        super.receberDano(dano * 1.2);
    }
}
