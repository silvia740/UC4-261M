"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Menu = void 0;
exports.criarSociedade = criarSociedade;
const readline_sync_1 = __importDefault(require("readline-sync"));
const Guerreiro_1 = require("./Guerreiro");
const Curandeiro_1 = require("./Curandeiro");
const Guardiao_1 = require("./Guardiao");
const Arqueiro_1 = require("./Arqueiro");
function criarSociedade() {
    return [
        new Guerreiro_1.Guerreiro("Seu Zé", 100, 100, 20, 8),
        new Curandeiro_1.Curandeiro("Fredo", 85, 85, 14, 6),
        new Guardiao_1.Guardiao("Samuel", 120, 120, 16, 12),
        new Arqueiro_1.Arqueiro("Diegolas", 90, 90, 19, 5)
    ];
}
class Menu {
    sociedade;
    heroiEscolhido = null;
    jornada;
    constructor(jornada) {
        this.sociedade = criarSociedade();
        this.jornada = jornada;
    }
    listarSociedade() {
        console.log("\n================================");
        console.log("         SOCIEDADE");
        console.log("================================");
        this.sociedade.forEach((personagem, indice) => {
            console.log("\n" + (indice + 1) + " - " + personagem.nome);
            if (personagem instanceof Guerreiro_1.Guerreiro) {
                console.log("Classe: Guerreiro");
                console.log("Força extra: " + personagem.forcaExtra);
            }
            else if (personagem instanceof Arqueiro_1.Arqueiro) {
                console.log("Classe: Arqueiro");
                console.log("Precisão: " + personagem.precisao);
            }
            else if (personagem instanceof Guardiao_1.Guardiao) {
                console.log("Classe: Guardião");
                console.log("Proteção extra: " + personagem.protecaoExtra);
            }
            else if (personagem instanceof Curandeiro_1.Curandeiro) {
                console.log("Classe: Curandeiro");
            }
            personagem.exibirStatus();
        });
    }
    escolherHeroi() {
        this.listarSociedade();
        const escolha = Number(readline_sync_1.default.question("\nEscolha seu herói: "));
        if (!Number.isInteger(escolha) ||
            escolha < 1 ||
            escolha > this.sociedade.length) {
            console.log("Escolha inválida!");
            return;
        }
        const personagem = this.sociedade[escolha - 1];
        if (!personagem.estaVivo()) {
            console.log("Este herói está derrotado!");
            return;
        }
        this.heroiEscolhido = personagem;
        console.log("\n" + personagem.nome + " foi escolhido para a aventura!");
    }
    enfrentarInimigo() {
        if (this.heroiEscolhido === null) {
            console.log("Primeiro escolha um herói!");
            return;
        }
        if (!this.heroiEscolhido.estaVivo()) {
            console.log("Este herói está derrotado!");
            this.heroiEscolhido = null;
            return;
        }
        if (this.jornada.terminou()) {
            console.log("Você já concluiu todos os confrontos!");
            return;
        }
        const resultado = this.jornada.iniciarProximoConfronto(this.heroiEscolhido);
        if (resultado === "derrota") {
            this.heroiEscolhido = null;
            console.log("Escolha outro herói para continuar a jornada.");
        }
        if (resultado === "vitoria" && this.jornada.terminou()) {
            this.encerrarAventura();
        }
    }
    consultarStatus() {
        if (this.heroiEscolhido === null) {
            console.log("Nenhum herói foi escolhido!");
            return;
        }
        this.heroiEscolhido.exibirStatus();
    }
    encerrarAventura() {
        console.log("\n================================");
        console.log("       FIM DA AVENTURA");
        console.log("================================");
        console.log("O Balrog do Boleto foi derrotado!");
        console.log("A Sociedade salvou a Terra dos Mercados!");
        console.log("O Cupom Único está protegido!");
        console.log("\nRESULTADO FINAL");
        console.log("Confrontos vencidos: 3/3");
        console.log("Herói vencedor: " + this.heroiEscolhido?.nome);
        console.log("\nPARABÉNS, AVENTUREIRO!");
    }
    reiniciarAventura() {
        const resposta = readline_sync_1.default.question("Deseja realmente reiniciar? (s/n): ");
        if (resposta.toLowerCase() !== "s") {
            console.log("Reinício cancelado.");
            return;
        }
        this.sociedade = criarSociedade();
        this.heroiEscolhido = null;
        this.jornada.reiniciar();
        console.log("\nA aventura foi reiniciada!");
    }
    iniciar() {
        let opcao;
        do {
            console.log("\n================================");
            console.log("   O SENHOR DOS MERCADOS II");
            console.log("================================");
            console.log("1 - Ver Sociedade");
            console.log("2 - Escolher herói");
            console.log("3 - Enfrentar inimigo");
            console.log("4 - Ver jornada");
            console.log("5 - Consultar status do herói");
            console.log("6 - Reiniciar aventura");
            console.log("0 - Sair");
            opcao = readline_sync_1.default.question("\nEscolha: ");
            switch (opcao) {
                case "1":
                    this.listarSociedade();
                    break;
                case "2":
                    this.escolherHeroi();
                    break;
                case "3":
                    this.enfrentarInimigo();
                    break;
                case "4":
                    this.jornada.mostrarProgresso();
                    break;
                case "5":
                    this.consultarStatus();
                    break;
                case "6":
                    this.reiniciarAventura();
                    break;
                case "0":
                    console.log("\nObrigado por jogar!");
                    console.log("Até a próxima aventura!");
                    break;
                default:
                    console.log("Opção inválida! Tente novamente.");
            }
        } while (opcao !== "0");
    }
}
exports.Menu = Menu;
