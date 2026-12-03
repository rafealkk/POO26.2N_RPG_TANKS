import { Tanque } from "./Tanque.ts";

export class TanqueMedio extends Tanque {
    constructor(modelo: string) {
        super(modelo);
        this._classe = "Médio";

        if (modelo === "M4 Sherman") {
            this._vidaMaxima = 80;
            this._reparo = 3;
            this._ataque = 40;
            this._chanceAcerto = 90;
        } else if (modelo === "T-34") {
            this._vidaMaxima = 90;
            this._reparo = 4;
            this._ataque = 60;
            this._chanceAcerto = 70;
        } else {
            throw new Error(`Modelo de tanque inválido: ${modelo}`);
        }

        this._vida = this._vidaMaxima;
    }
}
