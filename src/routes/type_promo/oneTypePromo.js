const { ValidationError, UniqueConstraintError } = require("sequelize");
const { TypePromotion } = require("../../db/sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get('/promofans/one_type_promo/:id', (req, res) => {

    TypePromotion.findByPk(req.params.id)
      .then(tp => {
          
          if(!tp) {
          const message = `null`
          return res.status(404).json({ message })
        }else{
        const message = 'La promotion a bien été trouvé.'
        return res.json({ message, data: tp })
        }
        
      })
      .catch(error => {
        const message = `La type n'a pas pu être récupéré. Réessayez dans quelques instants.`
        res.status(500).json({ message, data: error })
      })
  })
}