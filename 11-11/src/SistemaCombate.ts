
import { Personagem } from "../classes/Personagem";
import { Inimigo } from "../classes/Inimigo";
import { HabilidadeEspecial } from "../interfaces/HabilidadeEspecial";

export class SistemaCombate {

    executarAtaque(heroi: Personagem, inimigo: Inimigo): void {
        heroi.atacar(inimigo);
    }

    executarHabilidade(
        heroi: HabilidadeEspecial,
        inimigo: Personagem
    ): void {
        heroi.usarHabilidade(inimigo);
    }

    turnoInimigo(heroi: Personagem, inimigo: Inimigo): void {

        if (inimigo.estaVivo() && heroi.estaVivo()) {
            inimigo.atacar(heroi);
        }
    }

    verificarResultado(
        heroi: Personagem,
        inimigo: Inimigo
    ): string {

        if (!heroi.estaVivo()) {
            return "derrota";
        }

        if (!inimigo.estaVivo()) {
            return "vitoria";
        }

        return "continua";
    }
}
