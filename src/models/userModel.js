const { Error } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  return sequelize.define("User", {
    id_user: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        }
      },
    },
    pseudo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        }
      },
    },
    img: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: 'Cet email existe déjà'
      },
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        },
        isEmail: true,
      },
    },
    pwd: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        },
      },
    },
    tel: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        },
      },
    },
    adresse: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        },
      },
    },
    solde: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Le nombre bdcp est important .",
        },
      },
    },
    solde_euro: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Le nombre de euro est important .",
        },
      },
    },
    is_gagant_promo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: true
      }
    },
    is_gagant_jeu: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: true
      }
    },
    new: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: true
      }
    },
    etat_cpt: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: true
      }
    }
  });
};
