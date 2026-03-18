const { Promotion } = require('../../db/sequelize')
const {ValidationError,UniqueConstraintError}=require('sequelize')
//const auth = require('../../auth/auth')


const multer = require('multer')
const path = require('path');

// Définition des extensions autorisées
const allowedExtensions = ['.jpg', '.jpeg', '.png'];

// Définition des options de stockage pour multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './file'); // Dossier de destination des images
        // cb(null, '../okra_front-end/file'); // Dossier de destination des images
    },
    filename: function (req, file, cb) {
        // Génération d'un nom de fichier unique avec l'extension d'origine
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const extension = path.extname(file.originalname);
        cb(null, uniqueSuffix + extension);
    }
});

// Middleware multer pour la gestion de l'importation d'image
let erreurExt = false
const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const extension = path.extname(file.originalname);
        if (!allowedExtensions.includes(extension.toLowerCase())) {
            erreurExt = true
        }
        cb(null, true);
    }
});

  
module.exports = (app) => {
  app.put('/promofans/update_promo_mob/:id_promo', upload.single('image') ,(req, res) => {
    const id = req.params.id_promo
    const url = req.file ? req.file.filename : ""
//   if (erreurExt) return res.status(400).json({ message: "Extension de fichier non autorisée" })

    // console.log(" req.params", url)
    
    // const data = {
    //     img: url    
    // }
    // const data = {
    //     pseudo: req.body.pseudo,
    //     img: url ? url : "1696107733517-112485757.png",
    //     email: req.body.email,
    //     pwd: req.body.pwd,
    //     tel: req.body.tel,
    //     solde: req.body.solde,
    //   }

   if (req.file) {
      objet = { ...JSON.parse(req.body.insert), img: req.file.filename };
    } else {
      objet = JSON.parse(req.body.insert);
    }
    
    Promotion.update(objet, {
      where: { id_promo: id }
    })
    .then(_ => {
      return Promotion.findByPk(id).then(up => {
      
        if(up ===null){
          const message='Cette promotion n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

        const message = `Cette promotion de tirage a bien été modifié.`
        res.status(200).json({message, data: objet })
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