"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SistemaCombate = void 0;
const readline_sync_1 = __importDefault(require("readline-sync"));
const Guerreiro_1 = require("./Guerreiro");
const Arqueiro_1 = require("./Arqueiro");
const Guardiao_1 = require("./Guardiao");
const Curandeiro_1 = require("./Curandeiro");
class SistemaCombate {
    aplicarCura(curador, alvo, quantidade) {
        curador.curarAlvo(alvo, quantidade);
    }
    equiparItem(personagem, item) {
        personagem.equipar(item);
    }
    usarHabilidade(personagem, alvo) {
        personagem.usarHabilidade(alvo);
    }
    lutar(heroi, inimigo) {
        console.log("\n================================");
        console.log("        INÍCIO DO COMBATE");
        console.log("================================");
        console.log(inimigo.nome + " apareceu!");
        while (heroi.estaVivo() && inimigo.estaVivo()) {
            console.log("\n===== TURNO DO JOGADOR =====");
            console.log(heroi.nome + ": " +
                heroi.vida + "/" + heroi.vidaMaxima + " de vida");
            console.log(inimigo.nome + ": " +
                inimigo.vida + "/" + inimigo.vidaMaxima + " de vida");
            console.log("\n1 - Atacar");
            console.log("2 - Habilidade especial");
            console.log("3 - Curar");
            console.log("4 - Equipar item");
            console.log("5 - Ver status");
            console.log("0 - Fugir");
            const opcao = readline_sync_1.default.question("Escolha sua ação: ");
            let realizouAcao = false;
            switch (opcao) {
                case "1":
                    heroi.atacar(inimigo);
                    realizouAcao = true;
                    break;
                case "2":
                    if (heroi instanceof Guerreiro_1.Guerreiro ||
                        heroi instanceof Arqueiro_1.Arqueiro ||
                        heroi instanceof Guardiao_1.Guardiao ||
                        heroi instanceof Curandeiro_1.Curandeiro) {
                        this.usarHabilidade(heroi, inimigo);
                        realizouAcao = true;
                    }
                    else {
                        console.log("Este personagem não possui habilidade especial!");
                    }
                    break;
                case "3":
                    if (heroi instanceof Curandeiro_1.Curandeiro ||
                        heroi instanceof Guardiao_1.Guardiao) {
                        this.aplicarCura(heroi, heroi, 18);
                        realizouAcao = true;
                    }
                    else {
                        console.log("Este personagem não possui habilidade de cura!");
                    }
                    break;
                case "4":
                    if (heroi instanceof Guerreiro_1.Guerreiro ||
                        heroi instanceof Arqueiro_1.Arqueiro ||
                        heroi instanceof Curandeiro_1.Curandeiro) {
                        const item = readline_sync_1.default.question("Digite o nome do equipamento: ");
                        this.equiparItem(heroi, item);
                        realizouAcao = true;
                    }
                    else {
                        console.log("Este personagem não pode equipar itens!");
                    }
                    break;
                case "5":
                    heroi.exibirStatus();
                    inimigo.exibirStatus();
                    break;
                case "0":
                    console.log("Você fugiu do combate!");
                    return "fuga";
                default:
                    console.log("Opção inválida!");
            }
            // O inimigo só contra-ataca depois de uma ação válida.
            if (realizouAcao &&
                heroi.estaVivo() &&
                inimigo.estaVivo()) {
                console.log("\n===== TURNO DO INIMIGO =====");
                inimigo.atacar(heroi);
            }
        }
        if (heroi.estaVivo() && !inimigo.estaVivo()) {
            console.log("\n*** VITÓRIA! ***");
            console.log("Você derrotou " + inimigo.nome + "!");
            return "vitoria";
        }
        console.log("\n*** DERROTA! ***");
        console.log(heroi.nome + " não conseguiu vencer!");
        return "derrota";
    }
}
exports.SistemaCombate = SistemaCombate;
