class Voo {
    constructor(codigo, origem, destino) {
        // Validação de Dados (Encontro 11)
        if (origem === destino) {
            // Isso gera um ERRO VERMELHO e paralisa a criação do objeto!
            throw new Error(`Operação Negada: O voo ${codigo} não pode ter a origem igual ao destino!`);
        }
        if (codigo === "") {
            throw new Error("Erro de Segurança: Todo voo precisa de um código.");
        }

        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
    }
}
export default Voo;

// SISTEMA DE RADAR OOP - VERSÃO REFACTOR
class Voo {
    #status;
    codigo;
    destino;
    vento_kmh;

    constructor(codigo, destino, vento_kmh) {
        this.codigo = codigo;
        this.destino = destino;
        this.vento_kmh = vento_kmh;
        this.#status = "Aguardando Leitura do Radar";
    }

    get status() { return this.#status; }

    avaliarCondicoesClimaticas() {
        // A regra de negócio está encapsulada aqui. 
        // Se a regra mudar para 100km/h, você só muda nesta linha!
        if (this.vento_kmh > 80) {
            this.#status = "CANCELADO - Risco de Ciclone";
        } else {
            this.#status = "Liberado para Decolagem";
        }
    }
}

const dadosDaApi = [
    { id_voo: "G3-111", cidade: "Curitiba", vento_kmh: 90 },
    { id_voo: "LA-222", cidade: "São Paulo", vento_kmh: 40 }
];

// Mapeamento (Hidratação): Transformando JSON em Objetos Ricos
const listaDeVoos = dadosDaApi.map(dado => {
    const voo = new Voo(dado.id_voo, dado.cidade, dado.vento_kmh);
    voo.avaliarCondicoesClimaticas(); // O Objeto agora decide seu próprio status
    return voo;
});

// Exibição
listaDeVoos.forEach(voo => {
    console.log(`Voo ${voo.codigo} para ${voo.destino} | Status: ${voo.status}`);
});