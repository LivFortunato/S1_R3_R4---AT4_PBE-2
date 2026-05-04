import clienteRepository from "../repositories/clienteRepository.js"
import { Cliente } from "../models/Cliente.js";
import { Telefone } from "../models/Telefone.js";
import { Endereco } from "../models/Endereco.js";
import { limparNumero } from "../utils/limparNumero.js";
import { validarCPF } from "../utils/validarCpf.js";


const  clienteController = {
 
    async criar(req, res) {
        try {

            let {cep, numero, nome, cpf, telefones } = req.body;

            telefones = limparNumero(telefones);

            if(!validarCPF(req.body.cpf)){
                res.status(400).json({message: "CPF Inválido!!!"})
            }

            // if (!validarCPF(req.body.cpf)) {
            //     throw new Error("CPF inválido");
            // }

            const cliente = Cliente.criar(req.body);
            const telefone = Telefone.criar({ telefone: telefones, tipo: "NORMAL" });
            const endereco = Endereco.criar(req.body);

            console.log(endereco.logradouro, endereco.numero);
            

            const result = await clienteRepository.criar(cliente, telefone, endereco);

            res.status(201).json(result);

        } catch (error) {
            console.log(error);
            
            res.status(400).json({ erro: error.message });
        }
    },

    async atualizar(req, res) {
        try {
            const {id} = req.params;

            const cliente = Cliente.atualizar(req.body, id);
            const telefone = Telefone.atualizar(req.body, id);
            const endereco = Endereco.atualizar(req.body, id);

            const result = await clienteRepository.criar(cliente, telefone, endereco);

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
            const rows = await clienteRepository.selecionar();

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

            const result = await clienteRepository.deletar(id);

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

export default clienteController;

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