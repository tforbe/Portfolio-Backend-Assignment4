import express from 'express';
import { requireAuth, isAdmin } from '../middleware/auth.js';

import { 

    getQualifications, 
    createQualification, 
    getQualificationById, 
    updateQualification, 
    deleteQualification, 
    deleteAllQualifications 
    
} from '../controllers/qualificationController.js';

const router = express.Router();

// GET is public; POST and DELETE require valid token authentication
router.route('/')

    .get(getQualifications)
    .post(requireAuth, isAdmin, createQualification)
    .delete(requireAuth, isAdmin, deleteAllQualifications);

// GET is public; PUT and DELETE require valid token authentication
router.route('/:id')

    .get(getQualificationById)
    .put(requireAuth, isAdmin, updateQualification)
    .delete(requireAuth, isAdmin, deleteQualification);

export default router;
