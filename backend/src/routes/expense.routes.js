const express = require('express');
const { createExpense, updateExpense, deleteExpense, getExpenses } = require('../controllers/expense.controller');
const validate = require('../middleware/validate.middleware');
const { expenseSchema } = require('../validators');

const router = express.Router();

router.get('/', getExpenses);
router.post('/', validate(expenseSchema), createExpense);
router.put('/:id', validate(expenseSchema), updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
