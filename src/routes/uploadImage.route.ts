import express from 'express';
import { uploadFile } from '../controllers/uploadImage.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';
import { uploadStorage } from '../services/uploadImage.service';

const uploadImageRouter = express.Router();

uploadImageRouter
    .route(EMPTY_ROUTE)
    .post(uploadStorage.single('file'), uploadFile);

export default uploadImageRouter;
