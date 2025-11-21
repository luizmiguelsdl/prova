import { Sequelize } from 'sequelize';

//export const conn = new Sequelize("ade", "root", "123456789", {
//     host: 'localhost',
//     dialect: 'mysql'
//     })

export const conn = new Sequelize({
   dialect: 'sqlite',
    storage: './dev.sqlite'
})