"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guardiao = void 0;
const Personagem_1 = require("./Personagem");
class Guardiao extends Personagem_1.Personagem {
    protecaoExtra;
    constructor(nome, vida, vidaMaxima, ataque, defesa) {
        super(nome, vida, vidaMaxima, ataque, defesa);
        this.protecaoExtra = 5;
    }
    atacar(alvo) {
        if (!this.estaVivo() || !alvo.estaVivo() || alvo === this) {
            console.log("Não é possível realizar esse ataque!");
            return;
        }
        const dano = Math.max(1, this.ataque + this.protecaoExtra - alvo.defesaAtual);
        console.log(this.nome + " atacou com o Escudo do Rancho!");
        alvo.receberDano(dano);
    }
    receberDano(valor) {
        if (!Number.isFinite(valor) || valor <= 0) {
            console.log("Valor de dano inválido!");
            return;
        }
        if (!this.estaVivo()) {
            console.log(this.nome + " já está derrotado!");
            return;
        }
        const danoReduzido = Math.max(0, valor - this.protecaoExtra);
        if (danoReduzido === 0) {
            console.log(this.nome + " bloqueou o dano com seu escudo!");
            return;
        }
        console.log(this.nome + " reduziu o dano com sua proteção!");
        super.receberDano(danoReduzido);
    }
    curarAlvo(alvo, quantidade) {
        if (!this.estaVivo()) {
            console.log(this.nome + " não pode curar porque está derrotado!");
            return;
        }
        alvo.curar(quantidade);
    }
    usarHabilidade(alvo) {
        if (!this.estaVivo()) {
            console.log(this.nome + " não pode usar habilidade!");
            return;
        }
        console.log(this.nome + " usou ESCUDO DA RESISTÊNCIA!");
        this.curar(15);
    }
}
exports.Guardiao = Guardiao;
