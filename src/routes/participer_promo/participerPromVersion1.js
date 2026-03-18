const { ParticiperPromo, User } = require('../../db/sequelize')
const { ValidationError, UniqueConstraintError } = require('sequelize')



module.exports = (app) => {
    app.post('/promofans/participer_promo', (req, res) => {

        

      data =  {
            statut : false,
            id_user: req.body.id_user,
            id_promo: req.body.id_promo,
            
        }
        
        dataTwo= {solde:req.body.solde }
        
     User.update(dataTwo, {
      where: { id_user: req.body.id_user}
    })
    .then(_ => {
      return User.findByPk(data.id_user).then(up => {
      
        if(up ===null){
          const message='Cette User n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

       ParticiperPromo.create(data)

    .then(async part => {
            const message = `Participation réussie`
            return res.status(200).json({  part })   
    })
      })
      
    })
      
  

    .catch(error => {
        if (error instanceof ValidationError) {
            return res.status(400).json({ message: error.message, data: error })
        }else if(error instanceof UniqueConstraintError) {
            return res.status(400).json({ message: error.message, data: error })
        }else{
            return res.status(500).json({ message: error.message, data: error })
        }

       
    })

     

    })

}






