import express from "express"
const router = express.Router()
import {getContacts,getContact,addContactPage,addContact,UpdateContactPage,UpdateContact,DeleteContact} from "../controller/contacts.controller.js"


//routes------------
router.get('/home', getContacts)



router.get('/show-contact/:id',getContact)


router.get('/add-contact',addContactPage)

router.post('/add-contact',addContact)

router.get('/update-contact/:id',UpdateContactPage);

router.post('/update-contact/:id',UpdateContact );

router.get('/delete-contact/:id',DeleteContact);

export default router;