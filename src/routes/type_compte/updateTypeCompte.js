const { TypeCompte } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
//const auth = require('../../auth/auth')
  
module.exports = (app) => {
  app.put('/promofans/modifier_type_compte/:id_tp_cpt', (req, res) => {
    const id = req.params.id_tp_cpt
    TypeCompte.update(req.body, {
      where: { id_typC: id }
    })
    .then(_ => {
      return TypeCompte.findByPk(id).then(tp_cpt => {
      
        if(tp_cpt===null){
          const message='Ce type de compte n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

        const message = `Le type de compte a bien été modifié.`
        res.status(200).json({message, data: tp_cpt })
      })
      
    })
    .catch( error => {
      if(error instanceof ValidationError){
        return res.status(400).json({message:error.message,data:error})
      }

      if(error instanceof UniqueConstraintError){
        return res.status(400).json({message:error.message,data:error})
      }

      const message= 'Ce type de compte n\'a pas pu etre modifié.Réessayez dans quelques instant'
      res.status( 500 ).json( { message,data:error } )
    })
  })
}