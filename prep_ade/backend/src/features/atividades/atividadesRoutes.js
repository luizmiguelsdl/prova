import { Router } from "express";
import { criarAtividade,listarAtividades } from "./atividadesController.js";

const router = Router()

router.post("/criar-atividades",criarAtividade)
router.get("/listar-atividades",listarAtividades)

export default router;