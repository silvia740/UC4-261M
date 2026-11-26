


export class Inimigo extendt { Personagem } from "./Personagem";s Personagem {

    constructor(
        nome: string,
        vida: number,
        ataque: number,
        defesa: number
    ) {
        super(nome, vida, vida, ataque, defesa);
    }

    atacar(alvo: Personagem): void {

        if (!this.estaVivo() || !alvo.estaVivo()) return;

        const dano = Math.max(0, this.ataque - alvo.defesa);

        alvo.receberDano(dano);

        console.log(`${this.nome} contra-atacou!`);
        console.log(`Dano causado: ${dano}`);
    }
}
