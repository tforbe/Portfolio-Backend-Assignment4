import express from 'express';
import { requireAuth, isAdmin } from '../middleware/auth.js';

import { 

    getProjects, 
    createProject, 
    getProjectById, 
    updateProject, 
    deleteProject, 
    deleteAllProjects 
    
} from '../controllers/projectController.js';

const router = express.Router();

// GET is public; POST and DELETE require valid token authentication
router.route('/')

    .get(getProjects)
    .post(requireAuth, isAdmin, createProject)
    .delete(requireAuth, isAdmin, deleteAllProjects);

// GET is public; PUT and DELETE require valid token authentication
router.route('/:id')

    .get(getProjectById)
    .put(requireAuth, isAdmin, updateProject)
    .delete(requireAuth, isAdmin, deleteProject);

export default router;
