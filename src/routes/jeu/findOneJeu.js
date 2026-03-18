const { ValidationError, UniqueConstraintError } = require("sequelize");
const { JeuMois } = require("../../db/sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get('/promofans/one_jeu/:id', (req, res) => {
    JeuMois.findByPk(req.params.id)
      .then(user => {
          
          if(!user) {
          const message = `null`
          return res.status(404).json({ message })
        }else{
        const message = 'Le jeu a bien été trouvé.'
        return res.json({ message, data: user })
        }
        
      })
      .catch(error => {
        const message = `Le jeu n'a pas pu être récupéré. Réessayez dans quelques instants.`
        res.status(500).json({ message, data: error })
      })
  })
}