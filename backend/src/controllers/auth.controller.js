const { registerUser, loginUser } = require('../services/auth.service');
const { generateToken } = require('../utils/jwt');

const sanitizeUser = (user) => ({ id: user.id, name: user.name, email: user.email });

const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    const token = generateToken({ id: user.id, email: user.email });
    return res.status(201).json({ user: sanitizeUser(user), token });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const user = await loginUser(req.body);
    const token = generateToken({ id: user.id, email: user.email });
    return res.json({ user: sanitizeUser(user), token });
  } catch (error) {
    return next(error);
  }
};

const me = async (req, res, next) => {
  try {
    return res.json({ user: req.user });
  } catch (error) {
    return next(error);
  }
};

module.exports = { register, login, me };
