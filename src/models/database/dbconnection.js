const { Sequelize } = require("sequelize");

/**Configurar el accesesoa a la db */
const sequelize = new Sequelize(
    'mybooks',  // nombre de la db
    'root',     // usuario de la db
    '',         // contraseña del usuario de la db
    {
     host: "localhost", // servidor de la db
     dialect: "mysql",    // Tipo de db que voy a utilizar   
    }
);

module.exports = sequelize;
