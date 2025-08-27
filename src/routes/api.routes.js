const { Router } = require("express");
const router = Router();

/**Importar las rutas de libros */
const bookRouter = require("./books.routes") ;
router.use("/books",bookRouter);

/**Exportar el modulo de rutas */
module.exports = router;


