const { GagnerJeu, User } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const nodemailer = require('nodemailer');
const { Sequelize } = require('sequelize')


function choisirGagnants(personnes, nombreDeGagnants) {
  const gagnants = [];
  const copiePersonnes = [...personnes];

  for (let i = 0; i < nombreDeGagnants; i++) {
    if (copiePersonnes.length === 0) {
      // Si le tableau de personnes est épuisé, sortez de la boucle
      break;
    }

    const indexGagnant = Math.floor(Math.random() * copiePersonnes.length);
    const gagnant = copiePersonnes.splice(indexGagnant, 1)[0];
    gagnants.push(gagnant);
  }

  return gagnants;
}

module.exports = (app) => {
  app.post('/promofans/tirage_jeu', (req, res) => {
      
    const nombreDeGagnants = req.body.nombre;
    const personnes = req.body.users;

    // Appeler votre fonction pour choisir les gagnants
    const gagnants = choisirGagnants(personnes, nombreDeGagnants);

    // Mise à jour de la base de données pour marquer les gagnants
    const updatePromises = gagnants.map((gagnant) => {
 
      return GagnerJeu.create(
       {
          id_user: gagnant.id_user,
          id_jeu: gagnant.id_jeu,
          averti : true
        }
      );
    });
    
    Promise.all(updatePromises)
    .then(() => {

      const updateSolde = gagnants.map((gagnant) => {
        return User.update({
          solde: sequelize.literal(`solde + ${gagnant.gain}`), // Nouvelle valeur à ajouter
          is_gagant_jeu: true,
        },
          { where: { id_user: gagnant.id_user}}
        );
      });
      
        Promise.all(updateSolde)
        .then(() => {
    const sendMail = gagnants.map((gagnant) => {

            
        //-----Envoi du mail-----//
// Créez un transporteur SMTP
const transporter = nodemailer.createTransport({
host: 'node8-ca.n0c.com', // Remplacez par l'adresse de votre serveur SMTP
secure: true,
service: 'SMTP',
port: 465,
IMAP : 993,
auth: {

user: "promofans@evoluticgroupe.com",
pass: "A@zerty#2024",
},
});

const mailOptions = {
from: 'promofans@evoluticgroupe.com',
to:gagnant.email,
subject: 'Gagnant du jeu '+ gagnant.titre,
text: "Félicitations !!! "+"  \n"+ "Votre compte a été rechargé de "+gagnant.gain+" FANS pour avoir gagné au jeu " +gagnant.titre+"  \n"+ "Profiter en ! "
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
  
          
          const message = `tirage réussie`;
          return res.status(200).json({ message });
        })
        .catch((error) => {
         
        });
          
        });

      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        } else if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        } else {
          return res.status(500).json({ message: error.message, data: error });
        }
      });
  });
};
