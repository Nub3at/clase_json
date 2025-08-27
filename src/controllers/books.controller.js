/**Llamar al modelo*/

/**Funcion que muestra todos los registros de la base de datos*/
const index = async(req, res)=>{
    return res.status(201).json({
        status: true,
        message: "Listado de libros de forma correcta"
    });
};

/**Crear un registro especifico */
const create = async(req, res) =>{
    return res.status(201).json({
        status: true,
        message: "Libro creado de forma correcta"
    });
};

/**Mostrar un registro especifico */
const show = async(req, res) =>{
    return res.status(201).json({
        status: true,
        message: "Libro consultado de forma correcta"
    });
};

/**Actualizar un registro especifico */
const update = async(req, res) =>{
    return res.status(201).json({
        status: true,
        message: "Libro actualizado de forma correcta"
    });
};

/**Eliminar un registro especifico */
const destroy = async(req, res) =>{
    return res.status(201).json({
        status: true,
        message: "Libro eliminado de forma correcta"
    });
};

/**Exportar el controlador*/
module.exports = {
    index,
    create,
    show,
    update,
    destroy
};