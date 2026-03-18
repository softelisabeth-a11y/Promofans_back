const { User } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
//const auth = require('../../auth/auth')
  
module.exports = (app) => {
  app.post('/promofans/user',(req, res) => {
      
      const infos_user = {
        pseudo: req.body.pseudo,
        img: "1696107733517-112485757.png",
        email: req.body.email,
        pwd: req.body.pwd,
        tel: req.body.tel,
        solde: 500,
        etat_cpt:true,
        id_typC: req.body.id_typC,
        id_py: req.body.id_py
      }
console.log("mon body",infos_user )

      User.create(infos_user)
      .then(user => {
        const message = `L'utilisateur ${req.body.pseudo} a bien été crée.`
        res.json({ message,data:user })
      })
      .catch( error => {
        if(error instanceof ValidationError){
          return res.status(400).json({message:error.message,data:error})
        }

        if(error instanceof UniqueConstraintError){
            return res.status(400).json({message:error.message,data:error})
        }

        const message= 'L\'utilisateur n\'a pas pu etre ajouté.Réessayez dans quelques instant'

        res.status( 500 ).json( { message,data:error } )
      })


  })
} 