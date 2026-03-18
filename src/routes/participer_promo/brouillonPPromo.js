const { ParticiperPromo, User } = require('../../db/sequelize')
const { ValidationError, UniqueConstraintError } = require('sequelize')
const nodemailer = require('nodemailer');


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
                       pass: "A@zerty#2023",
                     },
                   });
   //  // Options de l'e-mail
                           const mailOptions = {
                               from: 'promofans@evoluticgroupe.com',
                               to: req.body.email,
                               subject: 'Participation à une promotion.',
                               text: "Merci d'avoir participer à notre promotion, voici l'adresse de récupération des lots : "+ req.body.adresse
                           };
                           
                    transporter.sendMail(mailOptions, (error, info) => {
                     if (error) {
                       console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
                     } else {
                        //   const message = 'Le user a bien été trouvé.'
                        //    return res.json({ message, data: req.body })
                       // console.log('E-mail envoyé : ' + info.response);

                       const message = `Participation réussie`
                       return res.status(200).json({  part })   
                     }
                   });

        
           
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






