const { Expense, Category } = require('../models');
const { ensureOwnership, listExpenses } = require('../services/expense.service');

const createExpense = async (req, res, next) => {
  try {
    const expense = await Expense.create({ ...req.body, userId: req.user.id });
    const result = await Expense.findByPk(expense.id, { include: [{ model: Category, attributes: ['id', 'name'] }] });
    return res.status(201).json(result);
  } catch (error) {
    return next(error);
  }
};

const updateExpense = async (req, res, next) => {
  try {
    const expense = await ensureOwnership(req.params.id, req.user.id);
    await expense.update(req.body);
    return res.json(expense);
  } catch (error) {
    return next(error);
  }
};

const deleteExpense = async (req, res, next) => {
  try {
    const expense = await ensureOwnership(req.params.id, req.user.id);
    await expense.destroy();
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

const getExpenses = async (req, res, next) => {
  try {
    const payload = {
      userId: req.user.id,
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      categoryId: req.query.categoryId ? Number(req.query.categoryId) : undefined,
      startDate: req.query.startDate,
      endDate: req.query.endDate,
    };
    const response = await listExpenses(payload);
    return res.json(response);
  } catch (error) {
    return next(error);
  }
};

module.exports = { createExpense, updateExpense, deleteExpense, getExpenses };
