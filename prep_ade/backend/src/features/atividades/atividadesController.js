import { usuariosModel } from "../usuarios/usuariosModel.js";
import { atividadesModel } from "./atividadesModel.js";

export const criarAtividade = async (req,res) =>{
    const {tipo_atividade,distancia_percorrida,duracao_atividade,quantidade_calorias,usuario_id} = req.body

    if (!tipo_atividade) {
        res.status(400).json({
            mensagem:"Tipo da atividade é Obrigatório"
        })
        return
    }

    if (!distancia_percorrida) {
        res.status(400).json({
            mensagem:"distancia percorrida é Obrigatório"
        })
        return
    }

    if (!duracao_atividade) {
        res.status(400).json({
            mensagem:"duracao atividade é Obrigatório"
        })
        return
    }

    if (!quantidade_calorias) {
        res.status(400).json({
            mensagem:"duracao atividade é Obrigatório"
        })
        return
    }

    if (!usuario_id) {
        res.status(400).json({
            mensagem:"usuario id é Obrigatório"
        })
        return
    }

    const findUsuario = await usuariosModel.findOne({
        where:usuario_id
    })

    if (!findUsuario) {
        res.status(404).json({
            mensagem:"Usuaário não encontrado!"
        })
        return
    }

    try {
        const atividade = await atividadesModel.create({tipo_atividade,distancia_percorrida,duracao_atividade,quantidade_calorias,usuario_id})

        res.status(201).json({
            mensagem:"Atividade criada!",
            atividade
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Internal server error"
        })
    }
}

export const listarAtividades = async (req,res) =>{
    try {
        const atividades = await atividadesModel.findAll({
            attributes:{excluides:["createdAt","updatedAt","usuario_id"]},
            incluide:{
                model: usuariosModel,
                attributes: {excluides: ["createdAt","updatedAt"]}
            }
        })

        if (!atividades) {
            res.status(404).json({
                mensagem:"Nenhuma atividade encontrada!"
            })
            return
        }

        res.status(200).json({atividades})
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Internal server error"
        })
    }
}