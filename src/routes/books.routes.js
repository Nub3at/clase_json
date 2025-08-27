/**Inicializar el enrutador de express */

const { Router } = require("express");

const router = Router();

/**Importar el controlador donde estan las funcionalidades a enrutar */
const {index, create, show, update, destroy} = require("../controllers/books.controller");

/**Mostrar los registros */
router.get("/", index);

/**Crear un registros */
router.post("/", create);

/**Mostrar un registros */
router.get("/:id", show);

/**Actualizar un registros */
router.put("/:id", update);

/**Eliminar un registros */
router.delete("/:id", destroy);

/**Exportar las rutas */
module.exports = router;