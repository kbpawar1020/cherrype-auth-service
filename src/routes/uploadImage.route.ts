import express from 'express';
import { uploadFile } from '../controllers/uploadImage.controller';
import { ID_ROUTE } from '../shared/constants/url';
import { uploadStorage } from '../services/uploadImage.service';

const uploadImageRouter = express.Router();

uploadImageRouter
    .route(ID_ROUTE)
    .post(uploadStorage.single('file'), uploadFile);

export default uploadImageRouter;
