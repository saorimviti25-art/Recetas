var sequelize = require('sequelize')

module.exports = (conexion) => {
    const RecetaSchema = conexion.define('receta', {
        idReceta: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        }, 
        nombreReceta: {
            type: sequelize.STRING
        },
        ingredientesR: {
            type: sequelize.TEXT
        },
        preparacionR: {
            type: sequelize.TEXT
        }
    });
    return RecetaSchema;
}