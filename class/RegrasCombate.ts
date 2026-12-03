export class RegrasCombate {
    static readonly municaoInicial = 20;
    static readonly combustivelPorTurno = 100;
    static readonly custoMovimento = 70;
    static readonly custoCarregamento = 30;
    static readonly custoDisparo = 30;
    static readonly custoReparo = 50;
    static readonly vidaRecuperada = 50;
    static readonly pesoPrecisao = 1.2;
    static readonly penalidadePrecisaoMovimento = 50;
    static readonly bonusEvasaoAlvo = 30;

    public static calcularChanceAcerto(chanceBase: number, atacanteEmMovimento: boolean, alvoEmMovimento: boolean): number {
        const pesoPrecisao = RegrasCombate.pesoPrecisao;
        const precisaoAjustada = chanceBase * pesoPrecisao;
        const penalidadeMovimento = atacanteEmMovimento ? RegrasCombate.penalidadePrecisaoMovimento : 0;
        const evasaoAlvo = alvoEmMovimento ? RegrasCombate.bonusEvasaoAlvo : 0;
        return Math.max(0, Math.min(100, precisaoAjustada - penalidadeMovimento - evasaoAlvo));
    }
}

export interface ResultadoDisparo {
    atacante: string;
    alvo: string;
    chance: number;
    acertou: boolean;
    dano: number;
    vidaRestante: number;
}
