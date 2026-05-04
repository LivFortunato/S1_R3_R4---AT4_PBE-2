export class Endereco {
    #id;
    #clienteId;
    #cep;
    #logradouro;
    #bairro;
    #complemento;
    #estado;
    #cidade;
    #numero;

    constructor(pClienteId, pCep, pLogradouro, pBairro, pComplemento, pEstado, pCidade, pNumero, pId) {
        this.clienteId = pClienteId;
        this.cep = pCep;
        this.logradouro = pLogradouro;
        this.bairro = pBairro;
        this.complemento = pComplemento;
        this.estado = pEstado;
        this.cidade = pCidade;
        this.numero = pNumero;
        this.#id = pId;
    }

    get id() {
        return this.#id;
    }

    set id(value) {
        if (value && value <= 0) {
            throw new Error("Id inválido");
        }
        this.#id = value;
    }

    get clienteId() {
        return this.#clienteId;
    }

    set clienteId(value) {
        if (value && value <= 0) {
            throw new Error("clienteId inválido");
        }
        this.#clienteId = value;
    }

    get cep() {
        return this.#cep;
    }

    set cep(value) {
        if (!value || value.length !== 8) {
            throw new Error("cep deve conter exatamente 8 dígitos");
        }
        this.#cep = value;
    }

    get logradouro() {
        return this.#logradouro;
    }

    set logradouro(value) {
        if (!value || value.length < 3) {
            throw new Error("Logradouro inválido");
        }
        this.#logradouro = value;
    }

    get bairro() {
        return this.#bairro;
    }

    set bairro(value) {
        if (!value) {
            throw new Error("Bairro obrigatório");
        }
        this.#bairro = value;
    }

    get complemento() {
        return this.#complemento;
    }

    set complemento(value) {
        this.#complemento = value || "";
    }

    get estado() {
        return this.#estado;
    }

    set estado(value) {
        if (!value || value.length !== 2) {
            throw new Error("Estado deve ter extamente 2 caracteres");
        }
        this.#estado = value;
    }

    get cidade() {
        return this.#cidade;
    }

    set cidade(value) {
        if (!value) {
            throw new Error("Cidade obrigatória");
        }
        this.#cidade = value;
    }

    get numero() {
        return this.#numero;
    }

    set numero(value) {
        if (!value) {
            throw new Error("Número obrigatório");
        }
        this.#numero = value;
    }

    static criar(dados, clienteId) {
        return new Endereco(clienteId, dados.cep, dados.logradouro, dados.bairro, dados.complemento, dados.estado, dados.cidade, dados.numero, null);
    }
}