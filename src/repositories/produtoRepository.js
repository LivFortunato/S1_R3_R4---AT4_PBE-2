import { connection } from "../configs/Database.js";

const produtoRepository = {

    criar: async (produto) => {
        const sql = `INSERT INTO produtos (idCategoria, nomeProduto, valor, vinculoImagem) VALUES (?, ?, ?, ?) `;

        const valores = [
            produto.idCategoria,
            produto.nomeProduto,
            produto.valor,
            produto.vinculoImagem
        ];

        const [rows] = await connection.execute(sql, valores);
        return rows;
    },

    atualizar: async (produto) => {
        const sql = `UPDATE produtos SET idCategoria =?, nomeProduto =?, valor =?, vinculoImagem =? WHERE Id =?;`
        const values = [produto.idCategoria, produto.nomeProduto, produto.valor, produto.vinculoImagem, produto.Id];
        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    selecionar: async () => {
        const sql = "SELECT * FROM produtos";
        const [rows] = await connection.execute(sql);
        return rows;
    },

    deletar: async (id) => {
        const sql = 'DELETE FROM produtos WHERE id=?;';
        const values = [id];
        const [rows] = await connection.execute(sql, values);
        return rows;
    }

};

export default produtoRepository;