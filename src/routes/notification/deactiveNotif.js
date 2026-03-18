const { Notification } = require('../../db/sequelize')
const { ValidationError, UniqueConstraintError, Op } = require('sequelize')

module.exports = (app) => {
    app.put('/promofans/update_notification' ,(req, res) => {
        // const dateString = req.params.date;
        // const date = new Date(dateString);

        // const day = date.getDate();
        // const month = date.getMonth() + 1;
        // const year = date.getFullYear();
        
        Notification.update(
            {is_active: false}, 
            {
                where: {
                    is_active: true,
                }
            })
        .then((state) => {
            const message = "Notifications désactivées."
            res.json({message, data: state})
        })
        .catch( error => {
            if(error instanceof ValidationError){
                return res.status(400).json({message:error.message,data:error})
            }

            if(error instanceof UniqueConstraintError){
                return res.status(400).json({message:error.message,data:error})
            }

            const message = "Une erreur s'est produite lors de la mise à jour des notifications.";
            res.status(500).json({ message, data: error });
        })
    })
}