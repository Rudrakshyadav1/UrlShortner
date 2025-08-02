import express from 'express';
import { body } from 'express-validator';
import {login,register} from '../controllers/auth.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
const router=express.Router();

router.post('/login',[
    body('email').isEmail().withMessage('Please enter a valid email address'),
],login);
router.post('/register', [
    body('firstname')
      .notEmpty()
      .withMessage('First name is required')
      .isAlpha()
      .withMessage('First name must contain only alphabetic characters')
      .trim(),
  
    body('lastname')
      .notEmpty()
      .withMessage('Last name is required')
      .isAlpha()
      .withMessage('Last name must contain only alphabetic characters')
      .trim(),
  
    body('email')
      .isEmail()
      .withMessage('Please enter a valid email address')
      .normalizeEmail(),
  
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long')
    //   .matches(/\d/)
    //   .withMessage('Password must contain at least one number') // At least one number
    //   .matches(/[A-Z]/)
    //   .withMessage('Password must contain at least one uppercase letter') // At least one uppercase letter
    //   .matches(/[a-z]/)
    //   .withMessage('Password must contain at least one lowercase letter') // At least one lowercase letter
    //   .trim(),
  
  ], register);

router.get("/per",authMiddleware,(req,res)=>{
  const uwp= {...req.user.toObject(),password:undefined}
  res.status(200).json({user:uwp})
});
  
export default router;