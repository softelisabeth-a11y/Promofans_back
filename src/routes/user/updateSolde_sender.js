const { User } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')


  
module.exports = (app) => {
  app.put('/promofans/updateSolde_sender/:id_user' ,(req, res) => {
    const id = req.params.id_user

    // console.log(" req.params", url)
    
    // const data = {
    //     img: url    
    // }
    const data = {
        solde: req.body.solde,
      }

    User.update(data, {
      where: { id_user: id }
    })
    .then(_ => {
      return User.findByPk(id).then(up => {
      
        const message = `Cette User de tirage a bien été modifié.`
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