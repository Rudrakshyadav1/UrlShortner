import express from 'express';
import { getAllUrls } from '../services/shortUrl.service.js';
const router=express.Router();

router.get('/userUrl',getAllUrls);
export default router;