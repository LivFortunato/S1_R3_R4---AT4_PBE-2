export class Telefone {
    #id;
    #cliente_id;
    #telefone;
    #tipo;

    constructor(pCliente_id, pTelefone, pTipo, pId) {
        this.cliente_id = pCliente_id;
        this.telefone = pTelefone;
        this.tipo = pTipo;
        this.id = pId;
    }

    get id() {
        return this.#id;
    }
    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get cliente_id() {
        return this.#cliente_id;
    }
    set cliente_id(value) {
        this.#validarClienteId(value);
        this.#cliente_id = value;
    }

    get telefone() {
        return this.#telefone;
    }
    set telefone(value) {
        this.#validarTelefone(value);
        this.#telefone = value;
    }

    get tipo() {
        return this.#tipo;
    }
    set tipo(value) {
        this.#tipo = value;
    }

    #validarId(value) {
        if (value && value < 0) {
            throw new Error("ID inválido");
        }
    }

    #validarClienteId(value) {
        if (value && value <= 0) {
            throw new Error("cliente_id inválido");
        }
    }

    #validarTelefone(value) {
        // if (!value || value.length < 10 || value.length > 11) {
        //     throw new Error("Telefone inválido");
        // }
    }
    static criar(dados) {        
        return new Telefone(
            dados.cliente_id,
            dados.telefone,
            dados.tipo,
            null
        );
    }

    static editar(dados, id) {
        return new Telefone(
            dados.cliente_id,
            dados.telefone,
            dados.tipo,
            id
        );
    }
}
