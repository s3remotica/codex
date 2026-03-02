const { Op, fn, col } = require('sequelize');
const { Expense, Category } = require('../models');
const { categorySummary } = require('../services/expense.service');

const getDashboard = async (req, res, next) => {
  try {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');

    const today = `${yyyy}-${mm}-${dd}`;
    const monthStart = `${yyyy}-${mm}-01`;
    const yearStart = `${yyyy}-01-01`;

    const [todayTotal, monthTotal, yearTotal, recentExpenses, categoryWise] = await Promise.all([
      Expense.sum('amount', { where: { userId: req.user.id, date: today } }),
      Expense.sum('amount', { where: { userId: req.user.id, date: { [Op.between]: [monthStart, today] } } }),
      Expense.sum('amount', { where: { userId: req.user.id, date: { [Op.between]: [yearStart, today] } } }),
      Expense.findAll({
        where: { userId: req.user.id },
        include: [{ model: Category, attributes: ['name'] }],
        order: [['date', 'DESC'], ['id', 'DESC']],
        limit: 5,
      }),
      categorySummary(req.user.id),
    ]);

    return res.json({
      totals: {
        today: Number(todayTotal || 0),
        month: Number(monthTotal || 0),
        year: Number(yearTotal || 0),
      },
      recentExpenses,
      categoryWise,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getDashboard };
