const express = require('express');
const bodyParser = require('body-parser')
var cors = require('cors')
const sequelize = require('./src/db/sequelize') //ORM
const nodemailer = require('nodemailer');
// const nodemon = require('nodemon');



const app = express()
app.use(express.static('file'))
 // .use(favicon(__dirname + '/favicon.ico'))

    
// app.use(cors())
// https://admin.promofan.evoluticgroupe.com
// http://127.0.0.1:5173/:5173
const port = 3200

const allowedOrigins = [
//   "https://admin.promofan.evoluticgroupe.com",
  "https://promofan97.com",
  "https://fans.letesarl.com",
  "http://127.0.0.1:5173",
  "http://localhost:5173",
  "http://192.168.247.55:8081",
  "*",
];

const corsOptions = {
  origin: allowedOrigins,
  methods: "GET,POST,PUT,DELETE",
  credentials: true,
};

app.use(cors(corsOptions));

app.get('/', (req, res) => {
    

    
//                                          //-----Envoi du mail-----//
//                 // Créez un transporteur SMTP
//                 const transporter = nodemailer.createTransport({
//                     host: 'node8-ca.n0c.com', // Remplacez par l'adresse de votre serveur SMTP
//                      secure: true,
//                      service: 'SMTP',
//                      port: 465,
//                      IMAP : 993,
//                      auth: {
//                       // TODO: replace `user` and `pass` values from <https://forwardemail.net>
//                       user: "promofans@evoluticgroupe.com",
//                       pass: "A@zerty#2024",
//                      },
//                   });
//   //  // Options de l'e-mail
//                           const mailOptions = {
//                               from: 'promofans@evoluticgroupe.com',
//                               to: "obierickanhonou@gmail.com",
//                               subject: 'Participation à une promotion.',
//                               text: "test" 
//                           };
                           
//                     transporter.sendMail(mailOptions, (error, info) => {
//                      if (error) {
//                       console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
//                       const message='Erreur lors de l\'envoi de l\'e-mail.';
//                       return  res.status(404).json({message})
//                      } else {
//                         //   const message = 'Le user a bien été trouvé.'
//                         //    return res.json({ message, data: req.body })
//                       // console.log('E-mail envoyé : ' + info.response);

//                           res.json('Hello !!') 
//                      }
//                   });

 res.json('Hello !!') 
   
})

app.get('/file/:filename', (req, res) => {
  // Récupérer le nom de fichier à partir des paramètres de l'URL
  const { filename } = req.params;

  // Chemin relatif vers l'image depuis le dossier "public"
  const imagePath = `file/${filename}`;

  // Envoyer l'image en tant que réponse
  res.sendFile(imagePath, { root: __dirname }, (err) => {
    if (err) {
      // Gérer les erreurs, par exemple, en renvoyant une image par défaut
      res.status(404).send('Image introuvable');
    }
  });
});

app.use(bodyParser.json())

// sequelize.initDb({ alter: true }) 

//Routes 

// pays
require('./src/routes/pays/getPays')(app)

// typeCompte
require('./src/routes/type_compte/getType_compte')(app)
require('./src/routes/type_compte/updateTypeCompte')(app)
require('./src/routes/type_compte/deleteTypeCompte')(app)

// typePromotion
require('./src/routes/type_promo/createTypePromo')(app)
require('./src/routes/type_promo/updateTypePromo')(app)
require('./src/routes/type_promo/deleteTypePromo')(app)
require('./src/routes/type_promo/findAllTypePromotion')(app)
require('./src/routes/type_promo/oneTypePromo')(app)

// typeTirage
require('./src/routes/type_tirage/createTypeTirage')(app)
require('./src/routes/type_tirage/updateTypeTirage')(app)
require('./src/routes/type_tirage/deleteTypeTirage')(app)
require('./src/routes/type_tirage/findAllTypeTirage')(app)

// user
require('./src/routes/user/createUser')(app)
require('./src/routes/user/findAllUser')(app)
require('./src/routes/user/etatUser')(app)
require('./src/routes/user/deleteUser')(app)
require('./src/routes/recupTypeCompteUser/findUserCompteParticulier')(app)
require('./src/routes/recupTypeCompteUser/findUserCompteProfessionnel')(app)
require('./src/routes/recupTypeCompteUser/UserInactif')(app)
require('./src/routes/user/updateUriUser')(app)
require('./src/routes/user/findOneUser')(app)
require('./src/routes/user/updateUser')(app)
require('./src/routes/user/updateProfil')(app)
require('./src/routes/user/verifierEmail')(app)
require('./src/routes/user/updatePwd')(app)
require('./src/routes/user/updateSolde_user')(app)
require('./src/routes/user/updateSolde_userByAdmin.js')(app)
require('./src/routes/user/updateNew.js')(app)
require('./src/routes/user/updateSoldeFans_user.js')(app)
require('./src/routes/user/updateSolde_sender.js')(app)
require('./src/routes/user/updateGagnantJeu.js')(app)
require('./src/routes/user/updateGagnantPromo.js')(app)


// promotion
require('./src/routes/promotion/creatPromo')(app)
require('./src/routes/promotion/getPromo')(app)
require('./src/routes/promotion/getProfessionel')(app)
require('./src/routes/promotion/updatePromo')(app)
require('./src/routes/promotion/findAllPromotion')(app)
require('./src/routes/promotion/delete')(app)
require('./src/routes/promotion/findOnePromo')(app)
require('./src/routes/promotion/lancerPromo')(app)
require('./src/routes/promotion/updatePromoMob')(app)

// participants
require('./src/routes/participer_promo/participerPromo')(app)
require('./src/routes/participer_promo/findAll_participant')(app)
require('./src/routes/participer_promo/findAll_gagnants')(app)
require('./src/routes/participer_promo/findOne_gagnant')(app)
require('./src/routes/participer_promo/findOne_partcipant')(app)
require('./src/routes/participer_promo/verify_participation')(app)
require('./src/routes/participer_promo/gagnant_promo.js')(app)
require('./src/routes/participer_promo/verify_lancement')(app)

// jeux
require('./src/routes/jeu/createJeux')(app)
require('./src/routes/jeu/findAllJeux')(app)
require('./src/routes/jeu/lancerJeu')(app)
require('./src/routes/jeu/deletJeu')(app)
require('./src/routes/jeu/updateJeu')(app)
require('./src/routes/jeu/bloquerJeux')(app)
require('./src/routes/jeu/findOneJeu')(app) 
require('./src/routes/jeu/listeJeuxLance')(app)
require('./src/routes/jeu/listeGagnantJeux')(app)

// gagner _jeu
require('./src/routes/gagner_jeu/tirageJeu')(app)
require('./src/routes/gagner_jeu/tirageJeux')(app)
// require('./src/routes/gagner_jeu/tirageManuel.')(app)
require('./src/routes/gagner_jeu/findOneJeu')(app)
require('./src/routes/gagner_jeu/findAlljeux.js')(app)
require('./src/routes/gagner_jeu/findOne_gagnant.js')(app)
require('./src/routes/gagner_jeu/updateGgtJeux.js')(app)


//Authentification
require('./src/routes/login/login')(app)

//Authentification Admin
require('./src/routes/loginAdmin/loginAdmin')(app)

// Admin
require('./src/routes/admin/findAll')(app)
require('./src/routes/admin/create')(app)
require('./src/routes/admin/delete')(app)
require('./src/routes/admin/update')(app)
require('./src/routes/admin/desactifAdmin')(app)

// Module
require('./src/routes/menu/finAll')(app)


// Module
require('./src/routes/accederMenu/findOne')(app)
require('./src/routes/accederMenu/findAll')(app)
require('./src/routes/accederMenu/create')(app)

// Historique
require('./src/routes/HistoriqueTransfert/getHistorique.js')(app)

// Notification
require('./src/routes/notification/deactiveNotif.js')(app)
require('./src/routes/notification/getNotif.js')(app)
require('./src/routes/notification/getNotifActive.js')(app)






//On ajoute la gestion des erreurs 404
app.use(({ res }) => {
    const message = 'Impossible de trouver la ressource demandée ! Vous pouvez essayer une autre URL.'
    res.status(404).json({ message })
 })
 app.listen(port, () => console.log(`Notre application Node est démarrée sur :http://localhost:${port}`))
