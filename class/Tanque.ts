import { Equipamento } from "./Equipamento.ts";
import { RegrasCombate } from "./RegrasCombate.ts";

export abstract class Tanque {
    protected  _modelo: string;
    protected _equipamento: Equipamento;
    protected  _classe: string;
    protected  _vidaMaxima: number;
    protected  _ataque: number;
    protected  _chanceAcerto: number;
    protected _vida: number;
    protected _reparo: number;
    protected _culatraCarregada ;
    protected _municao ;
    protected _combustivel ;
    protected _emMovimento ;

    protected constructor(modelo: string) {
        this._modelo = modelo;
        this._equipamento = new Equipamento();
        this._classe = "";
        this._vidaMaxima = 0;
        this._ataque = 0;
        this._chanceAcerto = 0;
        this._vida = 0;
        this._reparo = 0;
        this._culatraCarregada = false;
        this._municao = RegrasCombate.municaoInicial;
        this._combustivel = RegrasCombate.combustivelPorTurno;
        this._emMovimento = false;
    }

    public get modelo(): string { return this._modelo; }
    public get classe(): string { return this._classe; }
    public get vida(): number { return this._vida; }
    public get vidaMaxima(): number { return this._vidaMaxima; }
    public get culatra(): number { return this.culatraCarregada ? 1 : 0; }
    public get culatraCarregada(): boolean { return this._culatraCarregada; }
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
        this._combustivel = RegrasCombate.combustivelPorTurno;
        this._emMovimento = false;
    }

    public podeExecutar(acao: string): boolean {
        if (!this.estaVivo()) return false;

        switch (acao) {
            case "movimentar":
                return !this._emMovimento && this._combustivel >= RegrasCombate.custoMovimento;
            case "carregar":
                return !this._culatraCarregada && this._municao > 0
                    && this._combustivel >= RegrasCombate.custoCarregamento;
            case "reparar":
                return this._reparo > 0 && this._vida < this._vidaMaxima && this._combustivel >= RegrasCombate.custoReparo;
            case "atacar":
                return this._culatraCarregada && this._combustivel >= RegrasCombate.custoDisparo;
            default:
                return false;
        }
    }

    public movimentar(): void {
        if (!this.podeExecutar("movimentar")) throw new Error("Não é possível movimentar agora.");
        this.consumirCombustivel(RegrasCombate.custoMovimento);
        this._emMovimento = true;
    }

    public carregarMunicao(): void {
        if (!this.podeExecutar("carregar")) throw new Error("Não é possível carregar agora.");
        this.consumirCombustivel(RegrasCombate.custoCarregamento);
        this._culatraCarregada = true;
        this._municao--;
    }

    public repararTanque(): number {
        if (!this.podeExecutar("reparar")) throw new Error("Não é possível reparar agora.");
        this.consumirCombustivel(RegrasCombate.custoReparo);
        const recuperado = Math.min(RegrasCombate.vidaRecuperada, this._vidaMaxima - this._vida);
        this._vida += recuperado;
        this._reparo--;
        return recuperado;
    }

    // Consome um disparo e retorna o dano potencial, sem decidir se acertou.
    public atacar(): number {
        if (!this.podeExecutar("atacar")) throw new Error("Não é possível atacar agora.");
        this.consumirCombustivel(RegrasCombate.custoDisparo);
        this._culatraCarregada = false;
        const variacao = 0.8 + Math.random() * 0.4;
        const bonus = this._equipamento?.bonus ?? 0;
        return Math.max(1, Math.round((this._ataque + bonus) * variacao));
    }

    public receberDano(dano: number): void {
        if (!Number.isFinite(dano) || dano < 0) throw new Error("Dano inválido.");
        this._vida = Math.max(0, this._vida - dano);
    }

    public estaVivo(): boolean { return this._vida > 0; }
}
