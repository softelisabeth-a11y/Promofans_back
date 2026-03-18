const { Admin, User } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const multer = require('multer');
const path = require('path');

const allowedExtensions = ['.jpg', '.jpeg', '.png'];
const imageDestination = './file'; // Chemin de destination des images

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, imageDestination);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const extension = path.extname(file.originalname);
    cb(null, uniqueSuffix + extension);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    const extension = path.extname(file.originalname);
    const isAllowed = allowedExtensions.includes(extension.toLowerCase());
    cb(null, isAllowed);
  }
}).single('image');

module.exports = (app) => {
  app.post('/promofans/create_admin', (req, res) => {
    upload(req, res, async (uploadErr) => {
      if (uploadErr) {
        return res.status(400).json({ message: "Extension de fichier non autorisée" });
      }

      try {
        console.log("req.file", req.file);
      console.log("req.body", req.body);

      const url = req.file ? req.file.filename : "1696107733517-112485757.png";

      const existingAdmin = await Admin.findOne({
        where: { email: req.body.email }
      });

      if (existingAdmin) {
        const message = "Cet administrateur existe déjà";
        return res.json({ message, data: existingAdmin });
      } else {
        const user = await User.create({
          code: 1,
          pseudo: "AdminPromo",
          img: url,
          email: req.body.email,
          pwd: req.body.pwd,
          tel: req.body.tel,
          solde: 500,
          solde_euro: 500,
          is_gagant_promo : false,
          is_gagant_jeu : false,
          new : true,
          etat_cpt: true,
          id_typC: 2,
          id_py: 1
        });
      
        if (user) {
            // function generateRandomCode() {
            //   const min = 1000;
            //   const max = 9999;
            //   return Math.floor(Math.random() * (max - min + 1)) + min;
            // }
    
            // const randomCode = generateRandomCode();
            // const data = {
            //   code: `${randomCode}-FANS-${user.id_user}`
            // };
            const data = {
              code: new Date().getTime(),
            };
    
            await User.update(data, { where: { id_user: user.id_user } });
            const updatedUser = await User.findByPk(user.id_user);
    
            if (!updatedUser) {
              const message = 'Cet utilisateur n\'existe pas. Veuillez réessayer avec un autre identifiant.';
              return res.status(404).json({ message });
            }
    
            const infos_admin = {
                img: url,
                email: req.body.email,
                password: req.body.pwd,
                tel: req.body.tel,
                etat_cpt : true,
                id_user: user.id_user,
                type_admin: req.body.type
              };
      
              const admin = await Admin.create(infos_admin);
      
              const message = "Admin a été créé";
              return res.json({ message, data: admin });
          }

       
      }
      } catch (error) {
        if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        } else {
          return res.status(500).json({ message: error.message, data: error });
        }
      }
    });
  });
};
