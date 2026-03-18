const { User } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
const nodemailer = require('nodemailer');

  
module.exports = (app) => {
  app.put('/promofans/updateSolde_user/:id_user' ,(req, res) => {
    const id = req.params.id_user

    // console.log(" req.params", url)
    
    const gagnants = [
        {
            titre: "Notification de transfert",
            email : req.body.email2,
            message :"Vous avez reçu  un transfert de "+req.body.fans + " FANS de "+req.body.pseudo1 
         },
        {
            titre: "Notification de transfert",
            email : req.body.email1,
            message :"Transfert effectué pour "+req.body.fans + " FANS à "+req.body.pseudo2 
         }
]
    const data = {
        solde: req.body.solde,
      }

    User.update(data, {
      where: { id_user: id }
    })
    .then(_ => {
      return User.findByPk(id).then(up => {

        const sendMail = gagnants.map((gagnant) => {

            
            //-----Envoi du mail-----//
    // Créez un transporteur SMTP
    const transporter = nodemailer.createTransport({
    host: 'node1-ca.n0c.com', // Remplacez par l'adresse de votre serveur SMTP
    secure: true,
    service: 'SMTP',
    port: 465,
    IMAP : 993,
    auth: {
    
    user: "fans@letesarl.com",
    pass: "A@zerty#2024",
    },
    });
    
    const mailOptions = {
    from: 'fans@letesarl.com',
    to:"adminpigru@evoluticgroupe.com",
    // to:gagnant.email,
    subject: gagnant.titre,
    text: gagnant.message
    };
    
    transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
    console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
    } else {
    console.log("ok")
    }
    
    });
    })
    
            Promise.all(sendMail)
            .then(() => {
      
                const message = `Modification réussie.`
                res.status(200).json({message, data: up })
            })
            .catch((error) => {
             
            });
      
       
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