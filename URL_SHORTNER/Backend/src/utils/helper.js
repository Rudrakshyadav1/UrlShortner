import { nanoid } from "nanoid"
import jwt from "jsonwebtoken";
export const generateNanaoId=(len)=>{
    return nanoid(len);
}
export const signedToken = (payload) => {
    return jwt.sign({ userId: payload }, process.env.JWT_SECRET, { expiresIn: '1d' });
  };
  
export const tokenVerify = (token) => {
    try {
      return jwt.verify(token, process.env.JWT_SECRET); 
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  };
  