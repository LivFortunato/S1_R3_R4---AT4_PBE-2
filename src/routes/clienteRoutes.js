import { Router } from "express";
import clienteController from "../controllers/clienteController.js";

const clientesRoutes = Router();

clientesRoutes.get('/', clienteController.selecionar);
clientesRoutes.post('/', clienteController.criar);
clientesRoutes.put('/', clienteController.atualizar);
clientesRoutes.delete('/:id', clienteController.deletar);

export default clientesRoutes;