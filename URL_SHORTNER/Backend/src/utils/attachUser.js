import { tokenVerify } from './helper.js';

export const attachUser = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) return next();

  try {
    const user = tokenVerify(token);
    req.user = user;
    console.log('User attached:', req.user);
  } catch (error) {
    console.error('Token verification failed:', error.message);
  }

  next();
};
