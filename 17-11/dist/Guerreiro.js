"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guerreiro = void 0;
const Personagem_1 = require("./Personagem");
class Guerreiro extends Personagem_1.Personagem {
    forcaExtra;
    constructor(nome, vida, vidaMaxima, ataque, defesa) {
        super(nome, vida, vidaMaxima, ataque, defesa);
        this.forcaExtra = 5;
    }
    atacar(alvo) {
        if (!this.estaVivo() || !alvo.estaVivo() || alvo === this) {
            console.log("Não é possível realizar esse ataque!");
            return;
        }
        const dano = Math.max(1, this.ataque + this.forcaExtra - alvo.defesaAtual);
        console.log(this.nome + " atacou com o Facão de Cortar Salame!");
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
        const dano = Math.max(1, this.ataque + this.forcaExtra + 8 - alvo.defesaAtual);
        console.log(this.nome + " usou GOLPE DO AÇOUGUEIRO!");
        alvo.receberDano(dano);
    }
}
exports.Guerreiro = Guerreiro;
