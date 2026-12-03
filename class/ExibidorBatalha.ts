import type { Tanque } from "./Tanque.ts";
import { REGRAS_COMBATE } from "./RegrasCombate.ts";

/** Apresentação do combate no terminal, separada das regras. */
export class ExibidorBatalha {
    public mostrarStatus(turno: number, jogador: Tanque, inimigo: Tanque): void {
        console.log(`\n========== TANK KOMBAT | TURNO ${turno} ==========`);
        for (const [nome, tanque] of [["JOGADOR", jogador], ["INIMIGO", inimigo]] as const) {
            console.log(`${nome}: ${tanque.modelo} (${tanque.classe})`);
            console.log(`Vida: ${tanque.vida.toFixed(2)}/${tanque.vidaMaxima} | Munição: ${tanque.municao} | Culatra: ${tanque.culatra ? "Carregada" : "Vazia"}`);
            console.log(`Combustível: ${tanque.combustivel}/${REGRAS_COMBATE.combustivelPorTurno} | Reparos: ${tanque.reparo} | Movendo: ${tanque.emMovimento ? "Sim" : "Não"}`);
            console.log("----------------------------------------");
        }
    }
}
