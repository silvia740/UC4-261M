"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Arqueiro = void 0;
const Personagem_1 = require("./Personagem");
class Arqueiro extends Personagem_1.Personagem {
    precisao;
    constructor(nome, vida, vidaMaxima, ataque, defesa) {
        super(nome, vida, vidaMaxima, ataque, defesa);
        this.precisao = 7;
    }
    atacar(alvo) {
        if (!this.estaVivo() || !alvo.estaVivo() || alvo === this) {
            console.log("Não é possível realizar esse ataque!");
            return;
        }
        const dano = Math.max(1, this.ataque + this.precisao - alvo.defesaAtual);
        console.log(this.nome + " disparou uma Baguete Élfica!");
        alvo.receberDano(dano);
    }
    equipar(item) {
        console.log(this.nome + " equipou: " + item);
    }
    usarHabilidade(alvo) {
        if (!this.estaVivo() || !alvo.estaVivo() || alvo === this) {
            console.log("Não é possível usar essa habilidade!");
            return;
        }
        const dano = Math.max(1, this.ataque + this.precisao + 10 - alvo.defesaAtual);
        console.log(this.nome + " usou FLECHA DO CUPOM DOURADO!");
        alvo.receberDano(dano);
    }
}
exports.Arqueiro = Arqueiro;
