const { ValidationError, UniqueConstraintError } = require("sequelize");
const { User } = require("../../db/sequelize");
//const auth = require('../../auth/auth')
const nodemailer = require('nodemailer');

module.exports = (app) => {
  app.post('/promofans/checkemail', (req, res) => {

    console.log("req.body", req.body)
     User.findOne({ where: { email: req.body.email } })
            .then((user) => {
          if(!user) {
             
          const message = `null`
          return res.status(404).json({ message })
        }else{
            
                                         //-----Envoi du mail-----//
                // Créez un transporteur SMTP
                const transporter = nodemailer.createTransport({
                 host: 'node8-ca.n0c.com', // Remplacez par l'adresse de votre serveur SMTP
                  secure: true,
                  service: 'SMTP',
                  port: 465,
                  IMAP : 993,
                  auth: {
                    // TODO: replace `user` and `pass` values from <https://forwardemail.net>
                    user: "promofans@evoluticgroupe.com",
                    pass: "A@zerty#2024",
                  },
                });
//  // Options de l'e-mail
                        const mailOptions = {
                            from: 'promofans@evoluticgroupe.com',
                            to: req.body.email,
                            subject: 'Récupération de votre mot de passe.',
                            text: 'Votre code de récupération est le : '+ req.body.otp
                        };
                        
                 transporter.sendMail(mailOptions, (error, info) => {
                  if (error) {
                    console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
                  } else {
                       const message = 'Le user a bien été trouvé.'
                        return res.json({ message, data: req.body })
                    console.log('E-mail envoyé : ' + info.response);
                  }
                });
                const message = 'Le user a bien été trouvé.'
                return res.json({ message, data: req.body })
        
        }
        
      })
      .catch(error => {
        const message = `Le user n'a pas pu être récupéré. Réessayez dans quelques instants.`
        res.status(500).json({ message, data: req.body })
      })
  })
}