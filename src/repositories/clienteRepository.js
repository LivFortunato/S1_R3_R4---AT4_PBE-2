import { connection } from "../configs/Database.js";

const clienteRepository = {

    criar: async (cliente, telefone, endereco) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            console.log(cliente.nome, cliente.cpf);
            

            const sqlCli = 'INSERT INTO clientes(nome, cpf) VALUES (?, ?)';
            const valuesCli = [cliente.nome, cliente.cpf];
            const [rowsCli] = await conn.execute(sqlCli, valuesCli);

            console.log("teste: ", rowsCli.insertId, telefone.telefone);
            

            const sqlTel = 'INSERT INTO telefones_cliente(cliente_id, telefone) VALUES (?, ?)';
            const valuesTel = [rowsCli.insertId, telefone.telefone];
            const [rowsTel] = await conn.execute(sqlTel, valuesTel);

            console.log(rowsCli.insertId, endereco.cep, endereco.logradouro, endereco.bairro, endereco.complemento, endereco.estado, endereco.cidade, endereco.numero);
            

            const sqlEnd = 'INSERT INTO Endereco(cliente_id, cep, logradouro, bairro, complemento, estado, cidade, numero) VALUES (?, ?,?,?,?,?,?,?)';
            const valuesEnd = [rowsCli.insertId, endereco.cep, endereco.logradouro, endereco.bairro, endereco.complemento, endereco.estado, endereco.cidade, endereco.numero];
            const [rowsEnd] = await conn.execute(sqlEnd, valuesEnd);

            conn.commit();
            return { rowsCli, rowsTel, rowsEnd };
        } catch (error) {
            conn.rollback();
            throw new Error(error);
        }
        finally {
            conn.release();
        }
    },

     atualizar: async (cliente, telefone, endereco) => {

        const sqlCli = 'UPDATE clientes SET nome = ?, cpf = ? WHERE cliente_id = ?';
        const valuesCli = [cliente.nome, cliente.cpf, cliente.id];
        const [rowsCli] = await connection.execute(sqlCli, valuesCli);

        const sqlTel = 'UPDATE telefones_cliente SET numero = ? WHERE cliente_id = ?';
        const valuesTel = [telefone.numero, cliente.id];
        const [rowsTel] = await connection.execute(sqlTel, valuesTel);

        const sqlEnd = 'UPDATE endereco SET cep = ?, logradouro = ?, bairro = ?, complemento = ?, estado = ?, cidade = ?, numero = ? WHERE cliente_id = ?';
        const valuesEnd = [ endereco.cep, endereco.logradouro, endereco.bairro, endereco.complemento, endereco.estado, endereco.cidade, endereco.numero, cliente.id];
        const [rowsEnd] = await connection.execute(sqlEnd, valuesEnd);

        return { rowsCli, rowsTel, rowsEnd };
    },

    selecionar: async () => {

        const sqlCli = 'SELECT * FROM clientes';
        const [rowsCli] = await connection.execute(sqlCli);

        const sqlTel = 'SELECT * FROM telefones_cliente';
        const [rowsTel] = await connection.execute(sqlTel);

        const sqlEnd = 'SELECT * FROM endereco';
        const [rowsEnd] = await connection.execute(sqlEnd);

        return { rowsCli, rowsTel, rowsEnd };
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

export default clienteRepository;