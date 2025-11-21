import express from "express"
import cors from "cors"
import { errorHandler } from "./shared/errors/errorHandler.js"
import { conn } from "./config/sequelize.js"
import "../src/shared/database/associations.js"

import atividadesRoutes from "../src/features/atividades/atividadesRoutes.js"

const app = express()

//{force:true}
conn.sync()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
}))
app.use(express.json())


app.use('/api', atividadesRoutes)

app.use((request, response) => {
    response.status(404).json({ message: "Rota não encontrada" })
})

app.use(errorHandler)
export default app;