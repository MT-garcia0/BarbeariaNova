const {Sequelize} = require('sequelize');
const config = require('../database/database');


const sequelize = new Sequelize(
    config.database,
    config.username,
    config.pasowrd,
{

    host: config.host,
    dialect: config.dialect,
    logging:config.logging,


}
);
module.exports = sequelize;

