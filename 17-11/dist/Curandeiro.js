"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Curandeiro = void 0;
const Personagem_1 = require("./Personagem");
class Curandeiro extends Personagem_1.Personagem {
    constructor(nome, vida, vidaMaxima, ataque, defesa) {
        super(nome, vida, vidaMaxima, ataque, defesa);
    }
    curarAlvo(alvo, quantidade) {
        if (!this.estaVivo()) {
            console.log(this.nome + " não pode curar porque está derrotado!");
            return;
        }
        console.log(this.nome + " lançou uma cura!");
        alvo.curar(quantidade);
    }
    equipar(item) {
        console.log(this.nome + " equipou: " + item);
    }
    usarHabilidade(alvo) {
        if (!this.estaVivo()) {
            console.log(this.nome + " não pode usar habilidade!");
            return;
        }
        console.log(this.nome + " usou CURA MILAGROSA!");
        this.curar(20);
    }
}
exports.Curandeiro = Curandeiro;
