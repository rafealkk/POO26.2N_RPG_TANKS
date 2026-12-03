import { describe, expect, it } from "@jest/globals";
import { Tanque } from "./class/Tanque.ts";
import { TanqueLeve } from "./class/TanqueLeve.ts";
import { TanqueMedio } from "./class/TanqueMedio.ts";
import { TanquePesado } from "./class/TanquePesado.ts";

describe("Tanques e herança", () => {
    it("Verifica quais ações estão disponíveis para o tanque", () => {
        const tanque = new TanqueLeve("M2");
        expect(tanque.podeExecutar("carregar")).toBe(true);
        expect(tanque.podeExecutar("atacar")).toBe(false);
        expect(tanque.podeExecutar("reparar")).toBe(false);
        expect(tanque.podeExecutar("movimentar")).toBe(true);
        expect(tanque.podeExecutar("desconhecida")).toBe(false);

        tanque.carregarMunicao();
        expect(tanque.podeExecutar("carregar")).toBe(false);
        expect(tanque.podeExecutar("atacar")).toBe(true);

        tanque.receberDano(tanque.vidaMaxima);
        expect(tanque.podeExecutar("atacar")).toBe(false);
        expect(tanque.podeExecutar("movimentar")).toBe(false);
    });

    it("Carrega munição e consome combustível", () => {
        const tanque: Tanque = new TanqueLeve("M2");
        tanque.carregarMunicao();
        expect(tanque.culatra).toBe(1);
        expect(tanque.municao).toBe(19);
        expect(tanque.combustivel).toBe(70);
    });

    it("Repara o tanque até o máximo", () => {
        const tanque = new TanqueMedio("M4 Sherman");
        tanque.receberDano(40);
        expect(tanque.repararTanque()).toBe(40);
        expect(tanque.vida).toBe(80);
        expect(tanque.reparo).toBe(2);
    });

    it("Ataca quando o canhão está carregado", () => {
        const tanque = new TanquePesado("Tiger I");
        tanque.carregarMunicao();
        expect(tanque.atacar()).toBeGreaterThan(0);
        expect(tanque.culatra).toBe(0);
    });

    it("Aplica a resistência do tanque pesado", () => {
        const tanque = new TanquePesado("Tiger I");
        tanque.receberDano(50);
        expect(tanque.vida).toBe(80);
    });

    it("Aplica a vulnerabilidade do tanque leve", () => {
        const tanque = new TanqueLeve("M2");
        tanque.receberDano(20);
        expect(tanque.vida).toBe(41);
    });
});
