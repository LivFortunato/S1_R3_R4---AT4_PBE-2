

export class ItensPedido {
    #Id;
    #pedidoId;
    #produtoId;
    #quantidade;
    #valorItem;


    //Construtor
    constructor(ppedidoId, pprodutoId, pQuantidade, pValorItem, pId) {
        this.pedidoId = ppedidoId;
        this.produtoId = pprodutoId;
        this.quantidade = pQuantidade;
        this.valorItem = pValorItem;
        this.Id = pId;
    }

    //Getters
    get id() {
        return this.#Id;
    }
    get pedidoId() {
        return this.#pedidoId;
    }
    get produtoId() {
        return this.#produtoId;
    }
    get quantidade() {
        return this.#quantidade;
    }
    get valorItem() {
        return this.#valorItem;
    }

    //Setters
    set id(value) {
        this.#validarId(value);
        this.#Id = value;
    }
    set pedidoId(value) {
        this.#validarPedidoId(value);
        this.#pedidoId = value;
    }
    set produtoId(value) {
        this.#validarProdutoId(value);
        this.#produtoId = value;
    }
    set quantidade(value) {
        this.#validarQuantidade(value);
        this.#quantidade = value;
    }
     set valorItem(value) {
        this.#validarValorItem(value);
        this.#valorItem = value;
    }


    //Métodos auxiliares
    #validarId(value) {
        if (value && value <= 0) {
            throw new Error("Verifique o ID do cliente informado");

        }
    }
    #validarPedidoId(value) {
        if (value && value <= 0) {
            throw new Error("Verifique o ID do cliente informado");

        }
    }
    #validarProdutoId(value) {
        if (!value || value <= 0) {
            throw new Error("Não foi possível obter o subtotal");

        }
    }
     #validarQuantidade(value) {
        if (!value || value <= 0) {
            throw new Error("Não foi possível obter o quantidade");

        }
    }
     #validarValorItem(value) {
        if (!value || value <= 0) {
            throw new Error("Informe valor para o item");

        }
    }
static calcularSubTotal(itens){
    return(itens.reduce(
        (total, item) => total + (item.valorItem * item.quantidade), 0
    ))
}


    //Design Pattern
    static criar(dados) {
        return new ItensPedido(dados.pedidoId, dados.produtoId, dados.quantidade, dados.valorItem, null);
    }
    static editar(dados, id) {
        return new ItensPedido(dados.pedidoId, dados.produtoId, dados.quantidade, dados.valorItem, id)
    }
}