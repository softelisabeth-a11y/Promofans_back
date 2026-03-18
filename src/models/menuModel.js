module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Menu', {
      id_menu: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      lib: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Ce menu existe déjà'
        },
        validate: {
          notNull: {
            msg: 'Le libelé est requis'
          },
          notEmpty: {
            msg: 'Le libelé est requis'
          }
        }
      },
      lien: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Ce lien existe déjà'
        },
        validate: {
          notNull: {
            msg: 'Le lien est requis'
          },
          notEmpty: {
            msg: 'Le lien est requis'
          }
        }
      },
     
    })
  }