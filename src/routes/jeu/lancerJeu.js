const { JeuMois } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
//const auth = require('../../auth/auth')
  
module.exports = (app) => {
  app.put('/promofans/lancer_jeu/:id_jeu', (req, res) => {
    const id = req.params.id_jeu;
    
    const infoLancement = {
        etat_jeu:req.body.etat,
        date_deb:req.body.debut,
        date_fin:req.body.fin
    }

    JeuMois.update(infoLancement, {
      where: { id_jeu: id }
    })
    .then(_ => {
      return JeuMois.findByPk(id).then(jeu => {
      
        if(jeu===null){
          const message='Ce jeu n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

        const message = `Le jeu a bien été lancé.`
        res.json({message, data: jeu })
      })
      
    })
    .catch( error => {
      if(error instanceof ValidationError){
        return res.status(400).json({message:error.message,data:error})
      }

      if(error instanceof UniqueConstraintError){
        return res.status(400).json({message:error.message,data:error})
      }

      const message= 'Ce type de promotion n\'a pas pu etre modifié.Réessayez dans quelques instant'
      res.status( 500 ).json( { message,data:error } )
    })
  })
}