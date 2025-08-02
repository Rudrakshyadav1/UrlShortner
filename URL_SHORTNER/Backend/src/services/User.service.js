import bcrypt from 'bcryptjs';
import User from '../models/user.model.js';
import { signedToken, tokenVerify } from '../utils/helper.js';

export const registerUser = async (firstname, lastname, email, password) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      firstname,
      lastname,
      email,
      password: hashedPassword,
    });
    await user.save();
    return user;
  } catch (error) {
    console.error('Error registering user:', error);
    return null;
  }
};

export const loginUser = async (email, password) => {
  try {
    const user = await User.findOne({ email }); 
    if (!user) {
      return null;
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (passwordMatch) {
      return  user;  
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error logging in user:', error);
    return null;
  }
};
