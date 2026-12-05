import express from 'express';
import { chatWithConcierge } from '../controllers/chatController.js';

const router = express.Router();

router.post('/', chatWithConcierge);

export default router;
