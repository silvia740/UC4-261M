
import { Inimigo } from "./Inimigo";
import { Personagem } from "./Personagem";

export class ChefeFinal extends Inimigo {

    constructor() {
        super("Balrog do Boleto", 160, 24, 8);
    }

    atacar(alvo: Personagem): void {

        if (!this.estaVivo() || !alvo.estaVivo()) return;

        const dano = Math.max(
            0,
            this.ataque + 8 - alvo.defesa
        );

        alvo.receberDano(dano);

        console.log("☠ BALROG DO BOLETO LANÇOU A COBRANÇA FINAL!");
        console.log(`Dano causado: ${dano}`);
    }
}
