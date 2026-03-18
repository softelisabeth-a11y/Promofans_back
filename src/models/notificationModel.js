module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Notification', {
        id_notif: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        type: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: {
                    msg: 'Le type de notif est requis'
                },
            }
        },        
        is_active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            validate: {
                notNull: true
            }
        },
    })
}
