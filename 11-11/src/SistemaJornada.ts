
import { Inimigo } from "../classes/Inimigo";
import { ChefeFinal } from "../classes/ChefeFinal";

export class SistemaJornada {

    private indiceAtual: number = 0;

    private inimigos: Inimigo[] = [
        new Inimigo("Fiscal de Preços da Rede Alfa", 45, 10, 3),
        new Inimigo("Operador de Ofertas da Rede Ômega", 65, 14, 5),
        new Inimigo("Guardião do Servidor", 85, 18, 6),
        new ChefeFinal()
    ];

    obterInimigoAtual(): Inimigo | null {
        return this.inimigos[this.indiceAtual] ?? null;
    }

    concluirConfronto(): void {
        if (this.indiceAtual < this.inimigos.length) {
            this.indiceAtual++;
        }
    }

    verProgresso(): void {

        console.log("\n=== JORNADA ===");

        console.log(
            `Confrontos vencidos: ${this.indiceAtual}/${this.inimigos.length}`
        );

        if (this.terminou()) {
            console.log("A Sociedade salvou a Terra dos Mercados!");
        } else {
            console.log(
                `Próximo inimigo: ${this.inimigos[this.indiceAtual].nome}`
            );
        }
    }

    terminou(): boolean {
        return this.indiceAtual >= this.inimigos.length;
    }
}
