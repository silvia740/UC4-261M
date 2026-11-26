


export class Guardiao extends Personagem implements HabilidadeEspecial {

    constructor(
        nome: string,
        vida: number,
        vidaMaxima: number,
        ataque: number,
        defesa: number,
        public protecaoExtra: number
    ) {
        super(
            nome,
            vida,
            vidaMaxima,
            ataque,
            defesa + protecaoExtra
        );
    }

    atacar(alvo: Personagem): void {

        if (!this.estaVivo() || !alvo.estaVivo()) return;

        const dano = Math.max(0, this.ataque - alvo.defesa);

        alvo.receberDano(dano);

        console.log(`${this.nome} atacou com seu escudo!`);
    }

    usarHabilidade(_alvo: Personagem): void {

        if (!this.estaVivo()) return;

        this.curar(10);

        console.log(`${this.nome} utilizou DEFESA TOTAL!`);
    }

    exibirStatus(): void {
        super.exibirStatus();
        console.log(`Proteção extra: ${this.protecaoExtra}`);
    }
}
