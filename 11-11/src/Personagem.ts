

export class Arqueiro extends Personagem implements HabilidadeEspecial {

    constructor(
        nome: string,
        vida: number,
        vidaMaxima: number,
        ataque: number,
        defesa: number,
        public precisao: number
    ) {
        super(nome, vida, vidaMaxima, ataque, defesa);
    }

    atacar(alvo: Personagem): void {

        if (!this.estaVivo() || !alvo.estaVivo()) return;

        const dano = Math.max(
            0,
            this.ataque + this.precisao - alvo.defesa
        );

        alvo.receberDano(dano);

        console.log(`${this.nome} disparou uma flecha!`);
        console.log(`Dano causado: ${dano}`);
    }

    usarHabilidade(alvo: Personagem): void {

        if (!this.estaVivo() || !alvo.estaVivo()) return;

        const dano = Math.max(
            0,
            this.ataque + this.precisao * 2 - alvo.defesa
        );

        alvo.receberDano(dano);

        console.log(`${this.nome} utilizou CHUVA DE FLECHAS!`);
        console.log(`Dano causado: ${dano}`);
    }

    exibirStatus(): void {
        super.exibirStatus();
        console.log(`Precisão: ${this.precisao}`);
    }
}
