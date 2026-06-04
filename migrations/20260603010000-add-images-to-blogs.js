module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("blogs", "iconImageUrl", {
      type: Sequelize.STRING(500),
      allowNull: true,
      after: "iconName"
    });

    await queryInterface.addColumn("blogs", "iconImagePublicId", {
      type: Sequelize.STRING(255),
      allowNull: true,
      after: "iconImageUrl"
    });

    await queryInterface.addColumn("blogs", "coverImageUrl", {
      type: Sequelize.STRING(500),
      allowNull: true,
      after: "iconImagePublicId"
    });

    await queryInterface.addColumn("blogs", "coverImagePublicId", {
      type: Sequelize.STRING(255),
      allowNull: true,
      after: "coverImageUrl"
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("blogs", "coverImagePublicId");
    await queryInterface.removeColumn("blogs", "coverImageUrl");
    await queryInterface.removeColumn("blogs", "iconImagePublicId");
    await queryInterface.removeColumn("blogs", "iconImageUrl");
  }
};
