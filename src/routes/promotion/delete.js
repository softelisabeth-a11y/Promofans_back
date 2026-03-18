const { Promotion } = require('../../db/sequelize')
// const auth = require('../auth/auth')

module.exports = (app) => {
  app.delete('/promofans/delete_promo/:id', (req, res) => {
      
    Promotion.findByPk(req.params.id)
    
      .then(promo => {        
        if(promo === null) {
          const message = `La promo demandé n'existe pas. Réessayez avec un autre identifiant.`
          return res.status(404).json({ message })
        }

        return Promotion.destroy({ where: { id_promo: req.params.id } })
        .then(_ => {
          const message = `Le promo a bien été supprimé.`
          res.json({message, data: promo })
        })
      })
      .catch(error => {
        const message = `La promo n'a pas pu être supprimé. Réessayez dans quelques instants.`
        res.status(500).json({ message, data: error })
      })
  })
}