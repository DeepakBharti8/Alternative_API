import express from 'express';
import { searchInFile } from '../controllers/fileSearchController.js';
import { getTxtFileInfo } from '../controllers/fileInfoController.js';

const router = express.Router();

router.get('/search', searchInFile);
router.get('/txt-info', getTxtFileInfo);

export default router;
