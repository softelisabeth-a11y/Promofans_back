const { Admin } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
//const auth = require('../../auth/auth')

  
module.exports = (app) => {
  app.put('/promofans/desactive_admin/:id_admin',(req, res) => {
    const id = req.params.id_admin
    
    const data = {
        etat_cpt :req.body.etat_cpt
      }

      Admin.update(data, {
      where: { id_admin: id }
    })
    .then(_ => {
      return Admin.findByPk(id).then(up => {
      
        if(up ===null){
          const message='Cet admin n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

        const message = `Cet admin  a bien été modifié.`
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