const Joi = require('joi');
const { PAYMENT_METHODS } = require('./utils/constants');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(120).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(50).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const expenseSchema = Joi.object({
  amount: Joi.number().positive().required(),
  categoryId: Joi.number().integer().positive().required(),
  date: Joi.date().required(),
  paymentMethod: Joi.string().valid(...PAYMENT_METHODS).required(),
  notes: Joi.string().allow('').max(1000).optional(),
});

module.exports = { registerSchema, loginSchema, expenseSchema };
