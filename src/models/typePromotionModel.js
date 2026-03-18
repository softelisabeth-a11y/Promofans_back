module.exports = (sequelize, DataTypes) => {
    return sequelize.define('TypePromotion', {
      id_tp_promo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      lib_tp_promo: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Ce type de promotion existe déjà'
        },
        validate: {
          notNull: {
            msg: 'Ce type de promotion est requis'
          },
          notEmpty: {
            msg: 'Ce type de promotion  est requis'
          }
        }
      },
     
    })
  }