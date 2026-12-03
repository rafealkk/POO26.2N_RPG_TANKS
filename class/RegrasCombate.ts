/** Custos e regras compartilhados por tanque, batalha e orientações. */
export const REGRAS_COMBATE = {
    combustivelPorTurno: 100,
    custoMovimento: 70,
    custoCarregamento: 30,
    custoDisparo: 30,
    custoReparo: 50,
    vidaRecuperada: 50,
    pesoPrecisao: 1.2,
    penalidadePrecisaoMovimento: 50,
    bonusEvasaoAlvo: 30,
} as const;

export function calcularChanceAcerto(chanceBase: number, atacanteEmMovimento: boolean, alvoEmMovimento: boolean): number {
    const pesoPrecisao = REGRAS_COMBATE.pesoPrecisao;
    const precisaoAjustada = chanceBase * pesoPrecisao;
    const penalidadeMovimento = atacanteEmMovimento ? REGRAS_COMBATE.penalidadePrecisaoMovimento : 0;
    const evasaoAlvo = alvoEmMovimento ? REGRAS_COMBATE.bonusEvasaoAlvo : 0;
    return Math.max(0, Math.min(100, precisaoAjustada - penalidadeMovimento - evasaoAlvo));
}
