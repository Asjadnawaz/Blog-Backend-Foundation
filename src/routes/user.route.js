import express from 'express';
import multer from 'multer';
import { createUser } from '../controllers/user.controller.js';
import { upload } from '../middleware/multer.middleware.js';


const router = express.Router();

const imageFields = [
    {name: 'profile', maxCount: 1} ,
    {name: 'banner', maxCount: 1}
];

router.route('/create').post(upload.fields(imageFields) , createUser);

export default router;