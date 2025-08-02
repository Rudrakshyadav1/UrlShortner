import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const con = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Mongoose connected: ${con.connection.host}`);
    } catch (err) {
        console.log(`Error: ${err.message}`);
    }
};
export default connectDB;
