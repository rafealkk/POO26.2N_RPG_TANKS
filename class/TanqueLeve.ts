import { Tanque } from "./Tanque.ts";
import { Equipamento } from "./Equipamento.ts";

export class TanqueLeve extends Tanque {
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

    constructor(modelo: "M2", equipamento?: Equipamento) {
        super(modelo);
        this._classe = "Leve";
        this._vida = 65;
        this._vidaMaxima = this._vida;
        this._culatra = 0;
        this._municao = 20;
        this._reparo = 4;
        this._ataque = 30;
        this._chanceAcerto = 95;
        this._combustivel = 100;
        this._emMovimento = false;
        this._equipamento = equipamento;
    }

    public receberDano(dano: number): void {
        const danoAumentado = dano * 1.2;
        super.receberDano(danoAumentado);
    }
}
