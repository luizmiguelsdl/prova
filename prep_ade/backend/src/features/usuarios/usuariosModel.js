import { conn } from "../../config/sequelize.js";
import { DataTypes } from "sequelize";

export const usuariosModel = conn.define(
    "usuarios",
    {
        nome:{
            type:DataTypes.STRING,
            allowNull:false
        },
        email:{
            type:DataTypes.STRING,
            allowNull:false
        },
        nome_usuario:{
            type:DataTypes.STRING,
            allowNull:false
        },
        imagem:{
            type:DataTypes.STRING,
            allowNull:false
        },
        senha:{
            type:DataTypes.STRING,
            allowNull:false
        }
    },
    {
        timestamps:true
    }
)