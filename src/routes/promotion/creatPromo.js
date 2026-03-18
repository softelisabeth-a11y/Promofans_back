const { Promotion } = require('../../db/sequelize')
const { ValidationError, UniqueConstraintError } = require('sequelize')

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
    app.post('/promofans/promotion', upload.single('image'), (req, res) => {

        console.log("body", req.body)
        // console.log("fichier", req.file)

        // console.log("body", typeof req.body.option)


        if (erreurExt) return res.status(400).json({ message: "Extension de fichier non autorisée" })

        const url = req.file ? req.file.filename : "1696236210948-863518407.png"
        console.log("req.file", req.file)
        // console.log("ouvv", req.body.ouverture)


        // récupération objet
        const objet = JSON.parse(req.body.insert)
        

      data =  {
            img: url,
            titre: objet.titre,
            desc_promo: objet.descrip,
            prix: objet.prix,
            pp: objet.pp,
            limit: objet.limit,
            gain: objet.gain,
            adresse: objet.adresse,
            statut:false,
            etat_promo: false,
            nbre_gagnant:objet.gg,
            id_tp_promo:objet.id_p,
            id_tp_tirage :objet.id_t,
            id_user :objet.id_user
        }
      
  Promotion.create(data)

    .then(async promo => {
            const message = `Le Promotion a été créé`
            return res.json({  promo })   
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






