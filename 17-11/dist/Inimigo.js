"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inimigo = void 0;
const Personagem_1 = require("./Personagem");
class Inimigo extends Personagem_1.Personagem {
    constructor(nome, vida, ataque, defesa) {
        super(nome, vida, vida, ataque, defesa);
    }
    atacar(alvo) {
        if (!this.estaVivo()) {
            console.log(this.nome + " está derrotado e não pode atacar!");
            return;
        }
        if (!alvo.estaVivo() || alvo === this) {
            console.log("Alvo inválido!");
            return;
        }
        const dano = Math.max(1, this.ataqueAtual - alvo.defesaAtual);
        console.log(this.nome + " contra-atacou!");
        alvo.receberDano(dano);
    }
}
exports.Inimigo = Inimigo;
