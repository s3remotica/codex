const { Op, fn, col } = require('sequelize');
const { stringify } = require('csv-stringify/sync');
const { Expense, Category } = require('../models');

const monthlyReport = async (req, res, next) => {
  try {
    const report = await Expense.findAll({
      attributes: [[fn('DATE_FORMAT', col('date'), '%Y-%m'), 'month'], [fn('SUM', col('amount')), 'totalAmount']],
      where: { userId: req.user.id },
      group: [fn('DATE_FORMAT', col('date'), '%Y-%m')],
      order: [[fn('DATE_FORMAT', col('date'), '%Y-%m'), 'DESC']],
      raw: true,
    });

    return res.json(report);
  } catch (error) {
    return next(error);
  }
};

const categoryReport = async (req, res, next) => {
  try {
    const report = await Expense.findAll({
      attributes: [[col('Category.name'), 'category'], [fn('SUM', col('amount')), 'totalAmount'], [fn('COUNT', col('Expense.id')), 'entries']],
      include: [{ model: Category, attributes: [] }],
      where: { userId: req.user.id },
      group: ['Category.name'],
      raw: true,
    });

    return res.json(report);
  } catch (error) {
    return next(error);
  }
};

const exportCsv = async (req, res, next) => {
  try {
    const { startDate, endDate, categoryId } = req.query;
    const where = { userId: req.user.id };
    if (startDate || endDate) where.date = {};
    if (startDate) where.date[Op.gte] = startDate;
    if (endDate) where.date[Op.lte] = endDate;
    if (categoryId) where.categoryId = Number(categoryId);

    const expenses = await Expense.findAll({
      where,
      include: [{ model: Category, attributes: ['name'] }],
      order: [['date', 'DESC']],
    });

    const records = expenses.map((expense) => ({
      id: expense.id,
      amount: expense.amount,
      category: expense.Category?.name,
      date: expense.date,
      paymentMethod: expense.paymentMethod,
      notes: expense.notes || '',
    }));

    const csv = stringify(records, { header: true });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="expenses.csv"');
    return res.send(csv);
  } catch (error) {
    return next(error);
  }
};

module.exports = { monthlyReport, categoryReport, exportCsv };
