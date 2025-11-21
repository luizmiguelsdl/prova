import { conn } from "../../config/sequelize.js";
import { DataTypes } from "sequelize";

export const atividadesModel = conn.define(
    "atividades",
    {
        tipo_atividade:{
            type:DataTypes.STRING,
            allowNull:false
        },
        distancia_percorrida:{
            type:DataTypes.STRING,
            allowNull:false
        },
        duracao_atividade:{
            type:DataTypes.STRING,
            allowNull:false
        },
        quantidade_calorias:{
            type:DataTypes.STRING,
            allowNull:false
        },
        usuario_id:{
            type:DataTypes.STRING,
            allowNull:false
        }
    },
    {
        timestamps:true
    }
)