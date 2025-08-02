import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/\S+@\S+\.\S+/, 'Please provide a valid email'], 
  },
  password: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    default: 'https://api.dicebear.com/9.x/bottts/jpg', 
  },
}, {
  timestamps: true,
});

const User = mongoose.model('User', userSchema);

export default User;
