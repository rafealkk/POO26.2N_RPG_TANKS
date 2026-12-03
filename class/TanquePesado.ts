import { Tanque } from "./Tanque.ts";
import { Equipamento } from "./Equipamento.ts";

export class TanquePesado extends Tanque {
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

    constructor(modelo: "Tiger I", equipamento?: Equipamento) {
        super(modelo);
        this._classe = "Pesado";
        this._vida = 120;
        this._vidaMaxima = this._vida;
        this._culatra = 0;
        this._municao = 20;
        this._reparo = 2;
        this._ataque = 70;
        this._chanceAcerto = 80;
        this._combustivel = 100;
        this._emMovimento = false;
        this._equipamento = equipamento;
    }

    public receberDano(dano: number): void {
        const danoReduzido = dano * 0.8;
        super.receberDano(danoReduzido);
    }
}
