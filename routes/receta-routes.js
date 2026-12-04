var router = require('express').Router()
var {receta} = require('../conexion')

//ruta raiz
router.get('/',(req,res) => {
    res.render('pages/index')
})

//ruta para mostrar la pagina insrtar
router.get('/insertarReceta',(req,res) => {
    res.render('pages/insertarReceta')
})

//ruta o peticion para guardar un Receta nuevo en la DB
router.post('/guardarReceta',(req,res) => {
    receta.create(req.body)
    .then(() => {
        console.log('se inserto correctamente');
        res.redirect('/listarRecetas');
    })
    .catch((e) => {
        res.status(400).send('Error al instalar: '+e)
    })
})

//ruta para obtener la lista de Recetas y enviarlos a la pagina
router.get('/listarRecetas',(req,res) => {
    receta.findAll()
    .then((data) => {
        res.render('pages/listarRecetas', {recetas: data});
    })
    .catch((e) => {
        console.log('Error en la consulta: '+e)
    })
})

//ruta para buscar un Receta por su id
router.get('/buscarReceta/:idReceta',(req,res) => {
    receta.findAll({
        where: {
            idReceta:req.params.idReceta
        }
    })
    .then ((data) => {
        console.log(data)
        res.render('pages/modificarReceta',{receta:data})
    })
})

//ruta o peticion para modificar un Receta existente
router.post('/modificarReceta',(req,res) => {
    var idReceta =req.body.idReceta;
    const recetaModificada = {
        nombreReceta: req.body.nombreReceta,
        ingredientesR: req.body.ingredientesR,
        preparacionR: req.body.preparacionR
    }
    receta.update(recetaModificada, {
        where: {
            idReceta: idReceta
        }
    })
    .then(() => {
        res.redirect('/listarRecetas')
    })
    .catch((e) => {
        console.log('Error al modificar: '+e)
    })
})

//ruta o peticion para eliminar un Receta
router.get('/eliminarReceta/:idReceta', (req, res) => {
    receta.destroy({
        where: {
            idReceta: req.params.idReceta
        }
    })
    .then(() => {
        res.redirect('/listarRecetas')
    })
    .catch((e) => {
        res.status(400).send('Error al eliminar: '+e)
    })
})

module.exports = router;