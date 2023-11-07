import express from 'express';
import { uploadBlogFiles, uploadFile } from '../controllers/uploadImage.controller';
import { EMPTY_ROUTE, ID_ROUTE } from '../shared/constants/url';
import { uploadStorage } from '../services/aws.service';

const uploadImageRouter = express.Router();

const uploadMiddleware = uploadStorage.fields([
    { name: 'file1', maxCount: 1 },
    { name: 'file2', maxCount: 1 },
    { name: 'file3', maxCount: 1 },
  ]);

uploadImageRouter.route(ID_ROUTE).post(uploadStorage.single('file'), uploadFile);
uploadImageRouter.route(EMPTY_ROUTE).post(uploadMiddleware, uploadBlogFiles);

export default uploadImageRouter;
