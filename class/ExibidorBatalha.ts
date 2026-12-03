import { Tanque } from "./Tanque.ts";
import { RegrasCombate, ResultadoDisparo } from "./RegrasCombate.ts";


export class ExibidorBatalha {
    public mostrarStatus(turno: number, jogador: Tanque, inimigo: Tanque): string {
        const linhas = [`\n========== TANK KOMBAT | TURNO ${turno} ==========`];
        for (const [nome, tanque] of [["JOGADOR", jogador], ["INIMIGO", inimigo]] as const) {
            linhas.push(`${nome}: ${tanque.modelo} (${tanque.classe})`);
            linhas.push(`Vida: ${tanque.vida.toFixed(2)}/${tanque.vidaMaxima} | Munição: ${tanque.municao} | Culatra: ${tanque.culatraCarregada ? "Carregada" : "Vazia"}`);
            linhas.push(`Combustível: ${tanque.combustivel}/${RegrasCombate.combustivelPorTurno} | Reparos: ${tanque.reparo} | Movendo: ${tanque.emMovimento ? "Sim" : "Não"}`);
            linhas.push("----------------------------------------");
        }
        return linhas.join("\n");
    }

    public formatarDisparo(resultado: ResultadoDisparo): string {
        const { atacante, alvo, chance, acertou, dano, vidaRestante } = resultado;
        const descricao = acertou
            ? `BOOOOM! Acertou e causou ${dano.toFixed(2)} de dano! Vida do alvo: ${vidaRestante.toFixed(2)}`
            : "O disparo ERROU o alvo!";
        return `${atacante} dispara contra ${alvo}! (Chance: ${chance}%)\n${descricao}`;
    }

    public formatarFala(lado: string, funcao: string, tanque: string, fala: string): string {
        return `[${lado} | ${funcao} do ${tanque}]: ${fala}`;
    }
}
