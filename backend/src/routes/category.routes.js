const express = require('express');
const { Category } = require('../models');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const categories = await Category.findAll({ order: [['name', 'ASC']] });
    return res.json(categories);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
