import { Tanque } from "./class/Tanque.ts";
import { TanqueLeve } from "./class/TanqueLeve.ts";
import { TanqueMedio } from "./class/TanqueMedio.ts";
import { TanquePesado } from "./class/TanquePesado.ts";
import { Batalha } from "./class/Batalha.ts";
import prompt from "prompt-sync";
import { REGRAS_COMBATE } from "./class/RegrasCombate.ts";

const teclado = prompt();

const tanques = [
    new TanqueLeve("M2"),
    new TanqueMedio("M4 Sherman"),
    new TanqueMedio("T-34"),
    new TanquePesado("Tiger I"),
    
];

function lerOpcao(mensagem: string): number {
    const entrada = teclado(mensagem)?.trim();
    return entrada ? Number(entrada) : NaN;
}

console.clear();
console.log(String.raw`
==========================================
               TANK KOMBAT
==========================================
            __.---.___
        ___/__\_O_/___\___
       /___\__________/___\
       |===|\________/|===|
_______|===|__________|===|______

         PREPARE-SE PARA A GUERRA!
==========================================`);
teclado("Pressione ENTER para iniciar...");

let tanqueJogador: Tanque | undefined;
do {
    console.log("\n========== ESCOLHA SEU TANQUE ==========");
    for (const [indice, tanque] of tanques.entries()) {
        console.log(`${indice + 1}. ${tanque.modelo.padEnd(10)} | ${tanque.classe.padEnd(6)} | Vida ${tanque.vidaMaxima} | Ataque ${tanque.ataque} | Precisão ${tanque.chanceAcerto}%`);
    }
    const escolhaTanque = lerOpcao(`Escolha (1 a ${tanques.length}): `);
    tanqueJogador = tanques[escolhaTanque - 1];
    if (!tanqueJogador) console.log("Modelo inválido!");
} while (!tanqueJogador);

const tanquesInimigos = tanques.filter(tanque => tanque !== tanqueJogador);
const tanqueInimigo = tanquesInimigos[Math.floor(Math.random() * tanquesInimigos.length)]!;
const batalha = new Batalha(tanqueJogador, tanqueInimigo);

console.log(`\nSeu tanque: ${tanqueJogador.modelo}`);
console.log(`Inimigo detectado: ${tanqueInimigo.modelo}`);
teclado("Pressione ENTER para iniciar a batalha...");

let escolha = 0;
do {
    console.log(batalha.mostrarStatus());
    await batalha.mostrarOrientacaoCapitao();
    console.log(`1. Carregar canhão (-${REGRAS_COMBATE.custoCarregamento})`);
    console.log(`2. Reparar tanque (-${REGRAS_COMBATE.custoReparo})`);
    console.log("3. Consultar status (0)");
    console.log(`4. Atacar (-${REGRAS_COMBATE.custoDisparo})`);
    console.log(`5. Movimentar (-${REGRAS_COMBATE.custoMovimento})`);
    console.log("6. Finalizar turno (inimigo joga)");
    console.log("0. Sair");
    escolha = lerOpcao("Escolha uma opção: ");
    try {
        switch (escolha) {
            case 1: console.log(await batalha.carregar()); break;
            case 2: console.log(await batalha.reparar()); break;
            case 3: console.log(batalha.mostrarStatus()); break;
            case 4: console.log(await batalha.atacarInimigo()); break;
            //case 4: console.log(tanqueJogador.atacar()); break;
            case 5: console.log(await batalha.movimentar()); break;
            case 6: console.log(await batalha.finalizarTurno()); break;
            case 0: console.log("\nSaindo do jogo..."); break;
            default: console.log("Opção inválida!");
        }
    } catch (erro) {
        console.log(`\n${(erro as Error).message}`);
    }

    if (escolha !== 0 && batalha.batalhaAtiva()) {
        teclado("\nPressione ENTER para continuar...");
        // Limpa a tela e o histórico antes de mostrar o menu novamente.
        process.stdout.write("\x1b[2J\x1b[3J\x1b[H");
    }

} while (escolha !== 0 && batalha.batalhaAtiva());

if (!tanqueInimigo.estaVivo()) console.log("\nPARABÉNS, VOCÊ VENCEU!");
else if (!tanqueJogador.estaVivo()) console.log("\nFIM DE JOGO!");
