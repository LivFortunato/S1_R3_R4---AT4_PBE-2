import { Pedido } from "../models/Pedidos.js";
import { ItensPedido } from "../models/ItensPedido.js"
import pedidoRepository from "../repositories/pedidoRepository.js";
import { statusPedido } from "../enum/statusPedido.js";



const pedidoController = {

    async criar(req, res) {
        try {
            let { clienteId, itens } = req.body;

            const itensPedido = itens.map(item => {
                return ItensPedido.criar({
                    produtoId: item.produtoId,
                    quantidade: item.quantidade,
                    valorItem: item.valorItem
                });
            });

            const subTotalItens = ItensPedido.calcularSubTotal(itensPedido); // => Criar método para calcular
            const pedido = Pedido.criar({ clienteId, subTotal: subTotalItens, status: statusPedido.ABERTO });

            const result = await pedidoRepository.criar(pedido, itensPedido);

            res.status(201).json(result);

        } catch (error) {
            console.log(error);

            res.status(400).json({ erro: error.message });
        }
    },

    async atualizar(req, res) {
        try {
            const { id } = req.params;

            const { status } = req.body;

            const result = await pedidoRepository.atualizarStatus(id, status);

            res.status(200).json({
                sucesso: true,
                dados: result
            });

        } catch (error) {
            res.status(400).json({
                sucesso: false,
                erro: error.message
            });
        }
    },

    async selecionar(req, res) {
        try {
            const rows = await pedidoRepository.selecionar();

            res.status(200).json({
                dados: rows
            });

        } catch (error) {
            res.status(400).json({
                erro: error.message
            });
        }
    },

    async deletar(req, res) {
        try {
            const { id } = req.params;

            const result = await pedidoRepository.deletar(id);

            res.status(200).json({
                sucesso: true,
                dados: result
            });

        } catch (error) {
            res.status(400).json({
                sucesso: false,
                erro: error.message
            });
        }
    }

};

export default pedidoController;

async function consultaCep(cep) {
    try {
        const resApi = await axios.get(`https://viacep.com.br/ws${cep}/json/`);

        if (resApi.data.erro) {
            throw new Error('Cep não encontrado');
        }

        return resApi.data;
    } catch (error) {
        console.error(error)
        throw new Error("Erro ao buscar cep", error.message);

    }
}