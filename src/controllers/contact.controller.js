import {
  createContactService,
  deleteContactService,
  getContactByIdService,
  getContactsService
} from "../services/contact.service.js";

export const createContact = async (req, res, next) => {
  try {
    const contact = await createContactService(req.body);

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

export const getContacts = async (req, res, next) => {
  try {
    const contacts = await getContactsService(req.query);

    res.status(200).json({
      success: true,
      message: "Contacts fetched successfully",
      data: contacts.data,
      meta: contacts.meta
    });
  } catch (error) {
    next(error);
  }
};

export const getContactById = async (req, res, next) => {
  try {
    const contact = await getContactByIdService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Contact fetched successfully",
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

export const deleteContact = async (req, res, next) => {
  try {
    await deleteContactService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
