import { connection } from "../configs/Database.js";

const pedidoRepository = {

    criar: async (pedido, ItemPed) => {
        const conn = await connection.getConnection();
        try {
            conn.beginTransaction();

            console.log(pedido.clienteId, pedido.subTotal, pedido.status);
            

            const sqlPedido = 'INSERT INTO pedidos (ClienteId, SubTotal, Status) VALUES (?, ?, ?)';
            const valuesPedido = [pedido.clienteId, pedido.subTotal, pedido.status];
            const [rowsPedido] = await conn.execute(sqlPedido, valuesPedido);


            ItemPed.forEach(async element => {
                console.log(rowsPedido.insertId, element.produtoId, element.quantidade, element.valorItem);
                
                const sqlItemPed = 'INSERT INTO itens_pedidos(PedidoId, ProdutoId, Quantidade, ValorItem) VALUES (?, ?, ?, ?)';
                const valuesItemPed = [rowsPedido.insertId, element.produtoId, element.quantidade, element.valorItem];
                const [rowsItemPed] = await conn.execute(sqlItemPed, valuesItemPed);
            });

         conn.commit();
            return { rowsPedido};
        } catch (error) {
         conn.rollback();
            throw new Error(error);
        }
        finally {
            conn.release();
        }
    },
   
   atualizarStatus: async (id, status) => {
    const conn = await connection.getConnection();
    try {
        const sql = 'UPDATE pedidos SET Status = ? WHERE Id = ?';
        const [result] = await conn.execute(sql, [status, id]);

        return result;
    } finally {
        conn.release();
    }
},

    selecionar: async () => {

        const sqlCli = 'SELECT * FROM pedidos';
        const rows = await connection.execute(sqlCli);

        return  rows;
    },

    deletar: async (id) => {

        const sqlCli = 'DELETE FROM clientes WHERE cliente_id = ?';
        const valuesCli = [id];
        const [rowsCli] = await connection.execute(sqlCli, valuesCli);

        const sqlTel = 'DELETE FROM telefone_cliente WHERE clienteId = ?';
        const valuesTel = [id];
        const [rowsTel] = await connection.execute(sqlTel, valuesTel);

        const sqlEnd = 'DELETE FROM endereco WHERE clienteId = ?';
        const valuesEnd = [id];
        const [rowsEnd] = await connection.execute(sqlEnd, valuesEnd);

        return { rowsCli, rowsTel, rowsEnd };
    }

};

export default pedidoRepository;