const { Notification } = require('../../db/sequelize')
const { ValidationError, UniqueConstraintError } = require('sequelize')

module.exports = (app) => {
    app.get('/promofans/notifications' ,(req, res) => {
        // const date = req.params.date
        
        Notification.findAll({
            order:[["type", "ASC"]]
        })
        .then((notif) => {
            const message = "Notifications récupérées."
            res.json({message, data: notif})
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