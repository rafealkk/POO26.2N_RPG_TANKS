import { Tanque } from "./Tanque.ts";

export class TanquePesado extends Tanque {
    constructor(modelo: "Tiger I") {
        super(modelo);
        this._classe = "Pesado";
        this._vidaMaxima = 120;
        this._vida = this._vidaMaxima;
        this._reparo = 2;
        this._ataque = 70;
        this._chanceAcerto = 80;
    }

    public override receberDano(dano: number): void {
        super.receberDano(dano * 0.8);
    }
}
