import { Tanque } from "./Tanque.ts";
import { GeradorFalas } from "./GeradorFalas.ts";
import { EstrategiaInimigo } from "./EstrategiaInimigo.ts";
import { ExibidorBatalha } from "./ExibidorBatalha.ts";
import { RegrasCombate, type ResultadoDisparo } from "./RegrasCombate.ts";

export class Batalha {
    private _jogador: Tanque;
    private _inimigo: Tanque;
    private _turno = 1;
    private readonly _exibidor = new ExibidorBatalha();
    private readonly _estrategiaInimigo = new EstrategiaInimigo();
    // Experimento: false desativa as falas dos capitães.
    public capitaoAtivo = false;
    private _turnoOrientado = 0;
    private _orientacaoCapitao = "";

    constructor(jogador: Tanque, inimigo: Tanque, private _geradorFalas = new GeradorFalas()) {
        this._jogador = jogador;
        this._inimigo = inimigo;
        this._jogador.iniciarTurno();
        this._inimigo.iniciarTurno();
    }

    public async mostrarOrientacaoCapitao(): Promise<void> {
        if (!this.capitaoAtivo || !this.batalhaAtiva()) return;
        if (this._turnoOrientado !== this._turno) {
            this._orientacaoCapitao = await this.orientar(this._jogador, this._inimigo);
            this._turnoOrientado = this._turno;
        }
        // Reexibe a mesma orientação após a limpeza, sem outra chamada à API.
        console.log(this._orientacaoCapitao);
    }

    private async orientar(tanque: Tanque, alvo: Tanque): Promise<string> {
        const lado = "JOGADOR";
        const acoesDisponiveis = ["finalizar turno"];
        if (tanque.podeExecutar("carregar")) acoesDisponiveis.push("carregar");
        if (tanque.podeExecutar("atacar")) acoesDisponiveis.push("atacar");
        if (tanque.podeExecutar("reparar")) acoesDisponiveis.push("reparar");
        if (tanque.podeExecutar("movimentar")) acoesDisponiveis.push("movimentar");
        const fala = await this._geradorFalas.gerarFalaCapitao({
            turno: this._turno, lado, tanque: tanque.modelo, alvo: alvo.modelo,
            vida: tanque.vida, vidaMaxima: tanque.vidaMaxima, vidaAlvo: alvo.vida,
            combustivel: tanque.combustivel, municao: tanque.municao,
            culatraCarregada: tanque.culatraCarregada, reparos: tanque.reparo,
            emMovimento: tanque.emMovimento, alvoEmMovimento: alvo.emMovimento, acoesDisponiveis,
        });
        return this._exibidor.formatarFala(lado, "Capitão", tanque.modelo, fala);
    }

    public batalhaAtiva(): boolean {
        return this._jogador.estaVivo() && this._inimigo.estaVivo();
    }

    public mostrarStatus(): string {
        return this._exibidor.mostrarStatus(this._turno, this._jogador, this._inimigo);
    }

    private verificarAtiva(): void {
        if (!this.batalhaAtiva()) throw new Error("A batalha já terminou!");
    }

    public async carregar(): Promise<string> {
        this.verificarAtiva();
        this._jogador.carregarMunicao();
        const fala = await this._geradorFalas.gerarFalaMuniciador({
            turno: this._turno,
            lado: "JOGADOR",
            tanque: this._jogador.modelo,
            municaoRestante: this._jogador.municao,
        });
        return `Canhão carregado! (-${RegrasCombate.custoCarregamento} combustível)\n${this._exibidor.formatarFala("JOGADOR", "Municiador", this._jogador.modelo, fala)}`;
    }

    public async movimentar(): Promise<string> {
        this.verificarAtiva();
        this._jogador.movimentar();
        const fala = await this._geradorFalas.gerarFalaMotorista({
            turno: this._turno,
            lado: "JOGADOR",
            tanque: this._jogador.modelo,
            combustivelRestante: this._jogador.combustivel,
            emMovimento: this._jogador.emMovimento,
        });
        return `Manobra evasiva! (-${RegrasCombate.custoMovimento} combustível)\n${this._exibidor.formatarFala("JOGADOR", "Motorista", this._jogador.modelo, fala)}`;
    }

    public async reparar(): Promise<string> {
        this.verificarAtiva();
        const pontos = this._jogador.repararTanque();
        const fala = await this._geradorFalas.gerarFalaMecanico({
            turno: this._turno,
            lado: "JOGADOR",
            tanque: this._jogador.modelo,
            vidaRestante: this._jogador.vida,
            reparosRestantes: this._jogador.reparo,
        });
        return `Tanque reparado: +${pontos} de vida! (-${RegrasCombate.custoReparo} combustível)\n${this._exibidor.formatarFala("JOGADOR", "Mecânico", this._jogador.modelo, fala)}`;
    }

    private resolverDisparo(atacante: Tanque, alvo: Tanque): ResultadoDisparo {
        const danoPotencial = atacante.atacar();
        const chance = RegrasCombate.calcularChanceAcerto(atacante.chanceAcerto, atacante.emMovimento, alvo.emMovimento);
        const acertou = Math.random() * 100 < chance;
        const vidaAnterior = alvo.vida;
        if (acertou) alvo.receberDano(danoPotencial);
        return {
            atacante: atacante.modelo,
            alvo: alvo.modelo,
            chance,
            acertou,
            dano: vidaAnterior - alvo.vida,
            vidaRestante: alvo.vida,
        };
    }

    private async disparar(atacante: Tanque, alvo: Tanque): Promise<string> {
        const resultado = this.resolverDisparo(atacante, alvo);
        const { chance, ...contexto } = resultado;
        const lado = atacante === this._jogador ? "JOGADOR" : "INIMIGO";
        const fala = await this._geradorFalas.gerarFalaArtilheiro({
            turno: this._turno,
            lado,
            ...contexto,
        });
        return [
            this._exibidor.formatarDisparo(resultado),
            this._exibidor.formatarFala(lado, "Artilheiro", atacante.modelo, fala),
        ].join("\n");
    }

    public async atacarInimigo(): Promise<string> {
        this.verificarAtiva();
        const linhas = [await this.disparar(this._jogador, this._inimigo)];
        if (!this._inimigo.estaVivo()) linhas.push("\nVITÓRIA! Tanque inimigo destruído!");
        return linhas.join("\n");
    }

    public async turnoInimigo(): Promise<string> {
        if (!this.batalhaAtiva()) return "";
        const linhas = ["\n========== TURNO DO INIMIGO =========="];
        this._inimigo.iniciarTurno();

        if (this._estrategiaInimigo.deveReparar(this._inimigo)) {
            this._inimigo.repararTanque();
        }

        if (this._estrategiaInimigo.deveMovimentar(this._inimigo)) {
            this._inimigo.movimentar();
        }

        if (this._inimigo.podeExecutar("carregar")) {
            this._inimigo.carregarMunicao();
        }

        if (this._inimigo.podeExecutar("atacar")) {
            linhas.push(await this.disparar(this._inimigo, this._jogador));
        } else {
            linhas.push("Inimigo encerrou seu turno sem disparar.");
        }

        if (!this._jogador.estaVivo()) linhas.push("\nGAME OVER! Seu tanque foi destruído!");
        return linhas.join("\n");
    }

    public async finalizarTurno(): Promise<string> {
        this.verificarAtiva();
        const linhas = [await this.turnoInimigo()];
        if (this.batalhaAtiva()) {
            this._turno++;
            this._jogador.iniciarTurno();
            linhas.push(`\nTurno ${this._turno}: combustível do jogador restaurado para ${RegrasCombate.combustivelPorTurno}.`);
        }
        return linhas.join("\n");
    }
}
