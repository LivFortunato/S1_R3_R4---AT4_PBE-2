import { Router } from "express";
import produtoController from "../controllers/produtoController.js";
import uploadImagem from "../middlewares/upload.image.js";

const produtoRoutes = Router();

produtoRoutes.get('/', produtoController.selecionar);
produtoRoutes.post('/', uploadImagem, produtoController.criar);
produtoRoutes.put('/', uploadImagem, produtoController.atualizar);
produtoRoutes.delete('/:id', produtoController.deletar);

export default produtoRoutes;