import express from 'express';
import { requireAuth, isAdmin } from '../middleware/auth.js';

import { 

    getUsers, 
    createUser, 
    removeAllUsers, 
    getUserById, 
    updateUser, 
    deleteUser,
    signin,
    signout

} from '../controllers/userController.js';

const router = express.Router();


router.post('/signin', signin)
router.get('/signout', signout)

// POST is public; GET and DELETE require valid token authentication
router.route('/')

    .get(requireAuth, getUsers)
    .post(createUser)
    .delete(requireAuth, isAdmin, removeAllUsers);

// GET is public; PUT and DELETE require valid token authentication
router.route('/:id')

    .get(getUserById)
    .put(requireAuth, updateUser)
    .delete(requireAuth, isAdmin, deleteUser);

export default router;

