import dotenv from 'dotenv';
import connectDB from "./src/config/mongo.config.js";
import express from 'express';
import cors from 'cors';
import { redirectShortUrl } from './src/dao/shortUrl.js';
import short_url from './src/routes/shortUrl.route.js';
import authRoutes from './src/routes/auth.route.js'
import cookieParser from 'cookie-parser'
import { attachUser } from './src/utils/attachUser.js';
import userUrl from './src/routes/user.route.js'
dotenv.config({ path: './.env' });
const app=express();
connectDB();
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, 
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(attachUser);
//POST-url creation 
app.use('/api/create',short_url);
//GET-redirection 
app.get('/:id',redirectShortUrl);
app.use('/get',userUrl)
//authetication 
app.use('/api/auth',authRoutes);

export default app;
