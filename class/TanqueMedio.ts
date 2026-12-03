import { Tanque } from "./Tanque.ts";
import { Equipamento } from "./Equipamento.ts";

export class TanqueMedio extends Tanque {
    protected _classe: string;
    protected _vida: number;
    protected _vidaMaxima: number;
    protected _culatra: number;
    protected _equipamento: Equipamento | undefined;
    protected _municao: number;
    protected _reparo: number;
    protected _ataque: number;
    protected _chanceAcerto: number;
    protected _combustivel: number;
    protected _emMovimento: boolean;

    constructor(modelo: "M4 Sherman" | "T-34", equipamento?: Equipamento) {
        if (modelo !== "M4 Sherman" && modelo !== "T-34") {
            throw new Error(`Modelo de tanque inválido: ${modelo}`);
        }

        const atributos = modelo === "M4 Sherman"
            ? { vida: 80, reparo: 3, ataque: 40, chanceAcerto: 90 }
            : { vida: 90, reparo: 4, ataque: 60, chanceAcerto: 70 };

        super(modelo);
        this._classe = "Médio";
        this._culatra = 0;
        this._municao = 20;
        this._combustivel = 100;
        this._emMovimento = false;
        this._equipamento = equipamento;
        this._vida = atributos.vida;
        this._vidaMaxima = atributos.vida;
        this._reparo = atributos.reparo;
        this._ataque = atributos.ataque;
        this._chanceAcerto = atributos.chanceAcerto;
    }
}
