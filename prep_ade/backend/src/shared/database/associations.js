import { usuariosModel } from "../../features/usuarios/usuariosModel.js";
import { atividadesModel } from "../../features/atividades/atividadesModel.js";
//Associacões

usuariosModel.hasMany(atividadesModel,{foreignKey:"usuario_id"})
atividadesModel.belongsTo(usuariosModel,{foreignKey:"usuario_id"})

export {usuariosModel,atividadesModel}