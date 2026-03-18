const { TypeTirage } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
//const auth = require('../../auth/auth')
  
module.exports = (app) => {
  app.put('/promofans/modifier_type_tirage/:id_tp_tirage', (req, res) => {
    const id = req.params.id_tp_tirage
    TypeTirage.update(req.body, {
      where: { id_tp_tirage: id }
    })
    .then(_ => {
      return TypeTirage.findByPk(id).then(tp_cpt => {
      
        if(tp_cpt===null){
          const message='Ce type de tirage n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

        const message = `Le type de tirage a bien été modifié.`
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

      const message= 'Ce type de tirage n\'a pas pu etre modifié.Réessayez dans quelques instant'
      res.status( 500 ).json( { message,data:error } )
    })
  })
}