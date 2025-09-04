import Contact from "../models/contacts.model.js";

export const getContacts = async (req, res) => {
    const contacts = await Contact.find(); // Use 'Contact' model
    res.render('home', { contacts: contacts });
}

export const getContact= async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    res.render('show-contact', { contact });
}

export const addContactPage =(req,res)=>{res.render('add-contact')}


export const addContact= async (req,res)=>{

     const contact = await Contact.create(req.body)//or u can use this--- Contact.insertOne({
    //     first_name: req.body.first_name,
    //     last_name: req.body.last_name,
    //     phone:req.body.phone,
    //     email:req.body.email,
    //     address: req.body.address
    
    res.redirect("/home")
}

export const UpdateContactPage = async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    res.render('update-contact', { contact });
}

export const UpdateContact= async (req, res) => {
    await Contact.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/home');
}

export const DeleteContact= async (req, res) => {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect('/home');
}