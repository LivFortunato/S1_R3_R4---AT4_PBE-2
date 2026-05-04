
export class Pedido {
    #Id;
    #clienteId;
    #subTotal;
    #status;
    #dataCad;

    //Construtor
    constructor(pClienteId, pSubTotal, pStatus, pId) {
        this.clienteId = pClienteId;
        this.subTotal = pSubTotal;
        this.status = pStatus;
        this.id = pId;
    }

    //Getters
    get id() {
        return this.#Id;
    }
    get clienteId() {
        return this.#clienteId;
    }
    get subTotal() {
        return this.#subTotal;
    }
    get dataCad() {
        return this.#dataCad;
    }
    get status() {
        return this.#status;
    }

    //Setters
    set id(value) {
        this.#validarId(value);
        this.#Id = value;
    }
    set clienteId(value) {
        this.#validarClienteId(value);
        this.#clienteId = value;
    }
    set subTotal(value) {
        this.#validarSubTotal(value);
        this.#subTotal = value;
    }
    set status(value) {
        // this.#validarDataCad(value);
        this.#status = value;
    }

    //Métodos auxiliares
    #validarId(value) {
        if (value && value <= 0) {
            throw new Error("Verifique o ID do cliente informado");

        }
    }
    #validarClienteId(value) {
        if (value && value <= 0) {
            throw new Error("Verifique o ID do cliente informado");

        }
    }
    #validarSubTotal(value) {
        if (!value || value <= 0) {
            throw new Error("Não foi possível obter o subtotal");

        }
    }

    //Design Pattern
    static criar(dados) {
        return new Pedido(dados.clienteId, dados.subTotal, dados.status, null);
    }
    static editar(dados, id) {
        return new Pedido(dados.clienteId, dados.subTotal, dados.status, id)
    }
}