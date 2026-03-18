module.exports = (sequelize, DataTypes) => {
    return sequelize.define('TypeTirage', {
      id_tp_tirage: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      lib_tp_tirage: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Ce type de tirage existe déjà'
        },
        validate: {
          notNull: {
            msg: 'Ce type de tirage est requis'
          },
          notEmpty: {
            msg: 'Ce type de tirage  est requis'
          }
        }
      },
     
    })
  }