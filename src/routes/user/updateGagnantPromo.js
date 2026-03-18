const { User } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.put('/promofans/update_gagnant_promo/:id_user' ,(req, res) => {
    const id = req.params.id_user

    // console.log("id", id)
    // console.log("req.body.data", req.body)
    
    User.update(req.body, {
      where: { id_user: id }
    })
    .then(_ => {
      return User.findByPk(id).then(up => {
      
        if(up ===null){
          const message='Cette User n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

        const message = `Cet utilisateur a bien été modifié.`
        res.status(200).json({message, data: up })
      })
      
    })
    .catch( error => {
      if(error instanceof ValidationError){
        return res.status(400).json({message:error.message,data:error})
      }

      if(error instanceof UniqueConstraintError){
        return res.status(400).json({message:error.message,data:error})
      }

      const message= req.body
      res.status( 500 ).json( { message,data:error } )
    })
  })
}