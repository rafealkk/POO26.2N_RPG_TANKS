import { Equipamento } from "./Equipamento.ts";
import { REGRAS_COMBATE } from "./RegrasCombate.ts";

export abstract class Tanque {
    private _modelo: string;
    protected abstract _classe: string;
    protected abstract _vida: number;
    protected abstract _vidaMaxima: number;
    protected abstract _culatra: number;
    protected abstract _equipamento: Equipamento | undefined;
    protected abstract _municao: number;
    protected abstract _reparo: number;
    protected abstract _ataque: number;
    protected abstract _chanceAcerto: number;
    protected abstract _combustivel: number;
    protected abstract _emMovimento: boolean;

    protected constructor(modelo: string) {
        this._modelo = modelo;
    }

    public get modelo(): string { return this._modelo; }
    public get classe(): string { return this._classe; }
    public get vida(): number { return this._vida; }
    public get vidaMaxima(): number { return this._vidaMaxima; }
    public get culatra(): number { return this._culatra; }
    public get equipamento(): Equipamento | undefined { return this._equipamento; }
    public get municao(): number { return this._municao; }
    public get reparo(): number { return this._reparo; }
    public get ataque(): number { return this._ataque; }
    public get chanceAcerto(): number { return this._chanceAcerto; }
    public get combustivel(): number { return this._combustivel; }
    public get emMovimento(): boolean { return this._emMovimento; }

    public consumirCombustivel(valor: number): void {
        if (!Number.isFinite(valor) || valor < 0) throw new Error("Custo de combustível inválido.");
        if (this._combustivel < valor) throw new Error(`Combustível insuficiente! Disponível: ${this._combustivel}. Necessário: ${valor}.`);
        this._combustivel -= valor;
    }

    public iniciarTurno(): void {
        this._combustivel = 100;
        this._emMovimento = false;
    }

    public movimentar(): void {
        if (!this.estaVivo()) throw new Error("Tanque destruído não pode se movimentar.");
        if (this._emMovimento) throw new Error("O tanque já se movimentou neste turno.");
        this.consumirCombustivel(REGRAS_COMBATE.custoMovimento);
        this._emMovimento = true;
    }

    public carregarMunicao(): void {
        if (!this.estaVivo()) throw new Error("Tanque destruído não pode carregar.");
        if (this._culatra !== 0) throw new Error("Canhão já está carregado!");
        if (this._municao <= 0) throw new Error("Sem munição de reserva!");
        this.consumirCombustivel(REGRAS_COMBATE.custoCarregamento);
        this._culatra = 1;
        this._municao--;
    }

    public repararTanque(): number {
        if (!this.estaVivo()) throw new Error("Tanque destruído não pode ser reparado durante a batalha.");
        if (this._reparo <= 0) throw new Error("Não restam kits de reparo!");
        if (this._vida >= this._vidaMaxima) throw new Error("O tanque já está com a vida máxima!");
        this.consumirCombustivel(REGRAS_COMBATE.custoReparo);
        const recuperado = Math.min(50, this._vidaMaxima - this._vida);
        this._vida += recuperado;
        this._reparo--;
        return recuperado;
    }

    // Consome um disparo e retorna o dano potencial, sem decidir se acertou.
    public atacar(): number {
        if (!this.estaVivo()) throw new Error("Tanque destruído não pode atacar.");
        if (this._culatra !== 1) throw new Error("Sem munição na culatra!");
        this.consumirCombustivel(REGRAS_COMBATE.custoDisparo);
        this._culatra = 0;
        const variacao = 0.8 + Math.random() * 0.4;
        return Math.max(1, Math.round((this._ataque + (this._equipamento?.bonus ?? 0)) * variacao));
    }

    public receberDano(dano: number): void {
        if (!Number.isFinite(dano) || dano < 0) throw new Error("Dano inválido.");
        this._vida = Math.max(0, this._vida - dano);
    }

    public estaVivo(): boolean { return this._vida > 0; }
}
