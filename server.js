const express = require('express')
const app = express()

//**Importar el archivo de conexion a la db */
const sequelize = require('./src/models/database/dbconnection');

/**inportar el archivo de rutas */
const routes = require('./src/routes/api.routes');
app.use(express.json());
app.use('/api', routes);

/**Inicializar el servidor */
app.listen(4000, ()=>{
    console.log('Servidor ejecutandose de forma correcta en el puerto 4000')
    /**Conectandome a la db*/
    sequelize.sync({alter:true})
    .then(()=>{
        console.log("Conectado con éxito a la base de datos");
    })
    .catch((error)=>{
        console.log(`Error al conectarse a la base de datos. El error es: ${error}`);
    })
})