const { Error } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Promotion", {
    id_promo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    img: {
      type: DataTypes.STRING,
      allowNull: false
    },
    titre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        },
      },
    },
    desc_promo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        },
      },
    },
    prix: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        }
      },
    },
    pp: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        }
      },
    },
    limit: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        }
      },
    },
    gain: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        }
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
    date_deb: {
      type: DataTypes.DATE,
      allowNull: true,
     
    },
    date_fin: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    statut: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Le nombre bdcp est important .",
        },
      },
    },
    etat_promo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: true
      }
    },
    nbre_gagnant: {
      type: DataTypes.INTEGER,
      allowNull: false,
      notNull: true
    }
  });
};
