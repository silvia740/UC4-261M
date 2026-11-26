

export class Curandeiro extends Personagem implements Curavel, HabilidadeEspecial {

    curarAlvo(alvo: Personagem, quantidade: number): void {

        if (!this.estaVivo()) {
            console.log("Curandeiro derrotado!");
            return;
        }

        alvo.curar(quantidade);

        console.log(`${this.nome} tentou curar ${alvo.nome}!`);
    }

    usarHabilidade(_alvo: Personagem): void {

        if (!this.estaVivo()) return;

        this.curar(25);

        console.log(`${this.nome} utilizou CURA MILAGROSA!`);
    }
}
