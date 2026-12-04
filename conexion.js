var sequelize = require('sequelize')
var recetaModelo = require('./models/receta')
//const producto = require('./models/producto')

//conexion con la base de datos
/*const conexion = new sequelize('Recetas','root','WJASKROTO48+',{
    host: 'localhost',
    port: '3306',
    dialect: 'mysql'
});*/

//conexion con TiDB Cloud
const conexion = new sequelize('Recetas','MUT8Fh2u7LERHVP.root','ZfZqjV928TL3ir50',{
    host: 'gateway01.us-west-2.prod.aws.tidbcloud.com',
    port: '4000',
    dialect: 'mysql',
    dialectOptions: {
        ssl:{
            minVersion:'TLSv1.2',
            rejectUnauthorized: true
        }
    }
});


const receta = recetaModelo(conexion);

//verificamos la conexion
conexion.sync({force: false})
.then(() => {
    console.log('conectado exitosamente a la BD')
})
.catch((e) => {
    console.log('conectado exitosamente a la BD: '+e)
});

module.exports = {
    receta
}