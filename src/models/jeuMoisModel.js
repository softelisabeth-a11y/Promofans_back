const { Error } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  return sequelize.define("JeuMois", {
    id_jeu: {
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
    desc_jeu: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veillez renseigner le champ.",
        },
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
    date_deb: {
      type: DataTypes.DATE,
      allowNull: true,
      validate: {
        notNull: false
      },
    },
    date_fin: {
      type: DataTypes.DATE,
      allowNull: true,
      validate: {
        notNull: false
      },
    },
    statut: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      validate: {
        notNull: false
      },
    },
    etat_jeu: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      validate: {
        notNull: false
      }
    },
    nbre_gagnant: {
        type: DataTypes.INTEGER,
        allowNull: false,
        notNull: true
      },
    id_tp_tirage: {
      type: DataTypes.INTEGER,
      allowNull: false,
      notNull: true
    }
  });
};
