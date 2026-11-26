
import readlineSync from "readline-sync";

import { Personagem } from "../classes/Personagem";
import { Guerreiro } from "../classes/Guerreiro";
import { Arqueiro } from "../classes/Arqueiro";
import { Guardiao } from "../classes/Guardiao";
import { Curandeiro } from "../classes/Curandeiro";
import { Inimigo } from "../classes/Inimigo";

import { SistemaCombate } from "./SistemaCombate";
import { SistemaJornada } from "./SistemaJornada";

import { HabilidadeEspecial } from "../interfaces/HabilidadeEspecial";

export class Menu {

    private sociedade: Personagem[] = [
        new Guerreiro("Seu Zé", 120, 120, 25, 8),
        new Curandeiro("Fredo", 100, 100, 13, 6),
        new Guardiao("Samuel", 140, 140, 16, 15, 5),
        new Arqueiro("Diegolas", 95, 95, 22, 5, 8)
    ];

    private heroiEscolhido: Personagem = this.sociedade[0];

    private combate = new SistemaCombate();
    private jornada = new SistemaJornada();

    iniciar(): void {

        let opcao = "";

        while (opcao !== "0") {

            console.log("\n=== O SENHOR DOS MERCADOS II ===");
            console.log("1 - Ver Sociedade");
            console.log("2 - Escolher herói");
            console.log("3 - Enfrentar inimigo");
            console.log("4 - Ver jornada");
            console.log("0 - Sair");

            opcao = readlineSync.question("Escolha: ");

            switch (opcao) {

                case "1":
                    this.listarSociedade();
                    break;

                case "2":
                    this.escolherHeroi();
                    break;

                case "3":
                    this.iniciarCombate();
                    break;

                case "4":
                    this.jornada.verProgresso();
                    break;

                case "0":
                    console.log("Até a próxima aventura!");
                    break;

                default:
                    console.log("Opção inválida!");
            }
        }
    }

    private listarSociedade(): void {

        this.sociedade.forEach((personagem, indice) => {
            console.log(`\n${indice + 1} - ${personagem.nome}`);
            personagem.exibirStatus();
        });
    }

    private escolherHeroi(): void {

        this.listarSociedade();

        const numero = Number(
            readlineSync.question("\nEscolha seu herói: ")
        );

        const escolhido = this.sociedade[numero - 1];

        if (!escolhido || !escolhido.estaVivo()) {
            console.log("Herói inválido ou derrotado!");
            return;
        }

        this.heroiEscolhido = escolhido;

        console.log(`${escolhido.nome} foi escolhido!`);
    }

    private iniciarCombate(): void {

        if (this.jornada.terminou()) {
            console.log("A aventura já foi concluída!");
            return;
        }

        if (!this.heroiEscolhido.estaVivo()) {
            console.log("Escolha outro herói!");
            return;
        }

        const inimigo = this.jornada.obterInimigoAtual();

        if (!inimigo) return;

        console.log(`\nUm inimigo apareceu: ${inimigo.nome}!`);

        let resultado = "continua";

        while (resultado === "continua") {

            console.log("\n1 - Atacar");
            console.log("2 - Habilidade especial");
            console.log("3 - Ver status");
            console.log("0 - Voltar");

            const opcao = readlineSync.question("Escolha: ");

            if (opcao === "0") return;

            if (opcao === "3") {
                this.heroiEscolhido.exibirStatus();
                inimigo.exibirStatus();
                continue;
            }

            if (opcao === "1") {

                this.combate.executarAtaque(
                    this.heroiEscolhido,
                    inimigo
                );

            } else if (opcao === "2") {

                const heroi = this.heroiEscolhido as
                    Personagem & Partial<HabilidadeEspecial>;

                if (typeof heroi.usarHabilidade !== "function") {
                    console.log("Este herói não possui habilidade especial!");
                    continue;
                }

                this.combate.executarHabilidade(
                    heroi as HabilidadeEspecial,
                    inimigo
                );

            } else {
                console.log("Opção inválida!");
                continue;
            }

            resultado = this.combate.verificarResultado(
                this.heroiEscolhido,
                inimigo
            );

            if (resultado === "continua") {

                this.combate.turnoInimigo(
                    this.heroiEscolhido,
                    inimigo
                );

                resultado = this.combate.verificarResultado(
                    this.heroiEscolhido,
                    inimigo
                );
            }
        }

        if (resultado === "vitoria") {
            console.log("\nVocê venceu o confronto!");
            this.jornada.concluirConfronto();
        }

        if (resultado === "derrota") {
            console.log("\nVocê perdeu o confronto!");
        }
    }
}
