import express from 'express';
import { requireAuth, isAdmin } from '../middleware/auth.js';

import { 

    getContacts, 
    createContact, 
    getContactById, 
    updateContact, 
    deleteContact, 
    deleteAllContacts  

} from '../controllers/contactController.js';

const router = express.Router();

// GET is public; POST and DELETE require valid token authentication
router.route('/')
    
    .get(getContacts)
    .post(createContact)
    .delete(requireAuth, isAdmin, deleteAllContacts);

// GET is public; PUT and DELETE require valid token authentication
router.route('/:id')

    .get(getContactById)
    .put(requireAuth, isAdmin, updateContact)
    .delete(requireAuth, isAdmin, deleteContact);

export default router;  