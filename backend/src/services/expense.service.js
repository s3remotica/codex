const { Op, fn, col } = require('sequelize');
const { Expense, Category } = require('../models');

const expenseIncludes = [{ model: Category, attributes: ['id', 'name'] }];

const ensureOwnership = async (expenseId, userId) => {
  const expense = await Expense.findOne({ where: { id: expenseId, userId }, include: expenseIncludes });
  if (!expense) {
    const error = new Error('Expense not found');
    error.status = 404;
    throw error;
  }
  return expense;
};

const listExpenses = async ({ userId, page, limit, categoryId, startDate, endDate }) => {
  const where = { userId };
  if (categoryId) where.categoryId = categoryId;
  if (startDate || endDate) where.date = {};
  if (startDate) where.date[Op.gte] = startDate;
  if (endDate) where.date[Op.lte] = endDate;

  const offset = (page - 1) * limit;
  const { count, rows } = await Expense.findAndCountAll({
    where,
    include: expenseIncludes,
    order: [['date', 'DESC'], ['id', 'DESC']],
    limit,
    offset,
  });

  return {
    data: rows,
    meta: { page, limit, total: count, totalPages: Math.ceil(count / limit) || 1 },
  };
};

const categorySummary = async (userId) =>
  Expense.findAll({
    attributes: [[col('Category.name'), 'category'], [fn('SUM', col('amount')), 'totalAmount']],
    include: [{ model: Category, attributes: [] }],
    where: { userId },
    group: ['Category.name'],
    raw: true,
  });

module.exports = { ensureOwnership, listExpenses, categorySummary };
