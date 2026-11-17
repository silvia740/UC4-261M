"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChefeFinal = void 0;
const Inimigo_1 = require("./Inimigo");
class ChefeFinal extends Inimigo_1.Inimigo {
    constructor() {
        super("Balrog do Boleto", 110, 22, 8);
    }
    atacar(alvo) {
        if (!this.estaVivo()) {
            console.log(this.nome + " está derrotado!");
            return;
        }
        console.log("\n☠ BALROG DO BOLETO:");
        console.log("VOCÊ NÃO VAI PARCELAR!");
        super.atacar(alvo);
    }
}
exports.ChefeFinal = ChefeFinal;
