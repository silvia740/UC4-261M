"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SistemaJornada = void 0;
const ChefeFinal_1 = require("./ChefeFinal");
const FiscalPrecos_1 = require("./FiscalPrecos");
const OperadorOfertas_1 = require("./OperadorOfertas");
const SistemaCombate_1 = require("./SistemaCombate");
class SistemaJornada {
    etapaAtual = 0;
    combate = new SistemaCombate_1.SistemaCombate();
    criarInimigo() {
        switch (this.etapaAtual) {
            case 0:
                return new FiscalPrecos_1.FiscalPrecos();
            case 1:
                return new OperadorOfertas_1.OperadorOfertas();
            case 2:
                return new ChefeFinal_1.ChefeFinal();
            default:
                return null;
        }
    }
    iniciarProximoConfronto(heroi) {
        if (this.terminou()) {
            console.log("A jornada já foi concluída!");
            return "concluida";
        }
        const inimigo = this.criarInimigo();
        if (inimigo === null) {
            return "concluida";
        }
        console.log("\n================================");
        console.log("        NOVO CONFRONTO");
        console.log("================================");
        console.log("Etapa: " + (this.etapaAtual + 1) + "/3");
        console.log("Inimigo: " + inimigo.nome);
        const resultado = this.combate.lutar(heroi, inimigo);
        if (resultado === "vitoria") {
            this.etapaAtual++;
            console.log("\nConfronto concluído!");
            if (this.terminou()) {
                console.log("Você venceu todos os inimigos!");
            }
            else {
                console.log("O próximo confronto foi desbloqueado!");
            }
        }
        return resultado;
    }
    mostrarProgresso() {
        console.log("\n===== PROGRESSO DA JORNADA =====");
        console.log("Confrontos concluídos: " +
            this.etapaAtual + "/3");
        if (this.etapaAtual === 0) {
            console.log("Próximo inimigo: Fiscal de Preços");
        }
        else if (this.etapaAtual === 1) {
            console.log("Próximo inimigo: Operador de Ofertas");
        }
        else if (this.etapaAtual === 2) {
            console.log("Próximo inimigo: Balrog do Boleto");
        }
        else {
            console.log("Aventura concluída!");
        }
    }
    terminou() {
        return this.etapaAtual >= 3;
    }
    reiniciar() {
        this.etapaAtual = 0;
    }
}
exports.SistemaJornada = SistemaJornada;
