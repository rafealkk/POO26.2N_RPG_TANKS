import { Tanque } from "./Tanque.ts";
import { GeradorFalas } from "./GeradorFalas.ts";
import { EstrategiaInimigo } from "./EstrategiaInimigo.ts";
import { calcularChanceAcerto } from "./RegrasCombate.ts";

export class Batalha {
    private _jogador: Tanque;
    private _inimigo: Tanque;
    private _turno = 1;
    private _estrategiaInimigo = new EstrategiaInimigo();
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
        const lado = tanque === this._jogador ? "JOGADOR" : "INIMIGO";
        const acoesDisponiveis = ["finalizar turno"];
        if (tanque.culatra === 0 && tanque.municao > 0 && tanque.combustivel >= 30) acoesDisponiveis.push("carregar");
        if (tanque.culatra === 1 && tanque.combustivel >= 30) acoesDisponiveis.push("atacar");
        if (tanque.vida < tanque.vidaMaxima && tanque.reparo > 0 && tanque.combustivel >= 50) acoesDisponiveis.push("reparar");
        if (!tanque.emMovimento && tanque.combustivel >= 70) acoesDisponiveis.push("movimentar");
        const fala = await this._geradorFalas.gerarFalaCapitao({
            turno: this._turno, lado, tanque: tanque.modelo, alvo: alvo.modelo,
            vida: tanque.vida, vidaMaxima: tanque.vidaMaxima, vidaAlvo: alvo.vida,
            combustivel: tanque.combustivel, municao: tanque.municao,
            culatraCarregada: tanque.culatra === 1, reparos: tanque.reparo,
            emMovimento: tanque.emMovimento, alvoEmMovimento: alvo.emMovimento, acoesDisponiveis,
        });
        return `[${lado} | Capitão do ${tanque.modelo}]: ${fala}`;
    }

    public batalhaAtiva(): boolean {
        return this._jogador.estaVivo() && this._inimigo.estaVivo();
    }

    public mostrarStatus(): string {
        const linhas = [`\n========== TANK KOMBAT | TURNO ${this._turno} ==========`];
        for (const [nome, tanque] of [["JOGADOR", this._jogador], ["INIMIGO", this._inimigo]] as const) {
            linhas.push(`${nome}: ${tanque.modelo} (${tanque.classe})`);
            linhas.push(`Vida: ${tanque.vida.toFixed(2)}/${tanque.vidaMaxima} | Munição: ${tanque.municao} | Culatra: ${tanque.culatra ? "Carregada" : "Vazia"}`);
            linhas.push(`Combustível: ${tanque.combustivel}/100 | Reparos: ${tanque.reparo} | Movendo: ${tanque.emMovimento ? "Sim" : "Não"}`);
            linhas.push("----------------------------------------");
        }
        return linhas.join("\n");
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
        return `Canhão carregado! (-30 combustível)\n[JOGADOR | Municiador do ${this._jogador.modelo}]: ${fala}`;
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
        return `Manobra evasiva! (-70 combustível)\n[JOGADOR | Motorista do ${this._jogador.modelo}]: ${fala}`;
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
        return `Tanque reparado: +${pontos} de vida! (-50 combustível)\n[JOGADOR | Mecânico do ${this._jogador.modelo}]: ${fala}`;
    }

    private async disparar(atacante: Tanque, alvo: Tanque): Promise<string> {
        const danoPotencial = atacante.atacar();
        const chance = calcularChanceAcerto(atacante.chanceAcerto, atacante.emMovimento, alvo.emMovimento);
        const linhas = [`${atacante.modelo} dispara contra ${alvo.modelo}! (Chance: ${chance}%)`];
        const acertou = Math.random() * 100 < chance;
        let danoReal = 0;
        if (acertou) {
            const vidaAnterior = alvo.vida;
            alvo.receberDano(danoPotencial);
            danoReal = vidaAnterior - alvo.vida;
            linhas.push(`BOOOOM! Acertou e causou ${danoReal.toFixed(2)} de dano! Vida do alvo: ${alvo.vida.toFixed(2)}`);
        } else {
            linhas.push("O disparo ERROU o alvo!");
        }
        const lado = atacante === this._jogador ? "JOGADOR" : "INIMIGO";
        const fala = await this._geradorFalas.gerarFalaArtilheiro({
            turno: this._turno,
            lado, 
            atacante: atacante.modelo,
            alvo: alvo.modelo,
            acertou, 
            dano: danoReal,
            vidaRestante: alvo.vida,
        });
        linhas.push(`[${lado} | Artilheiro do ${atacante.modelo}]: ${fala}`);
        return linhas.join("\n");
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
            try {
                this._inimigo.repararTanque();
            } catch (erro) {
                linhas.push((erro as Error).message);
            }
        }

        if (this._estrategiaInimigo.deveMovimentar(this._inimigo)) {
            this._inimigo.movimentar();
        }

        if (this._estrategiaInimigo.podeCarregar(this._inimigo)) {
            this._inimigo.carregarMunicao();
        }

        if (this._estrategiaInimigo.podeDisparar(this._inimigo)) {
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
            linhas.push(`\nTurno ${this._turno}: combustível do jogador restaurado para 100.`);
        }
        return linhas.join("\n");
    }
}
