require('dotenv').config();
const app = require('./app');
const { sequelize, Category } = require('./models');
const { CATEGORY_LIST } = require('./utils/constants');

const PORT = process.env.PORT || 5000;

const bootstrap = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    for (const name of CATEGORY_LIST) {
      await Category.findOrCreate({ where: { name }, defaults: { name } });
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

bootstrap();
