import { Contact } from "../models/index.js";
import ApiError from "../utils/apiError.js";
import {
  buildListQueryOptions,
  buildPaginatedResponse
} from "../utils/listQuery.js";

export const createContactService = async (payload) => {
  return Contact.create(payload);
};

export const getContactsService = async (query = {}) => {
  const listOptions = buildListQueryOptions({
    query,
    searchableFields: ["name", "email", "service", "message"],
    allowedSortFields: [
      "id",
      "name",
      "email",
      "service",
      "createdAt",
      "updatedAt"
    ],
    exactFilters: ["service"],
    likeFilters: ["name", "email"],
    dateFilters: [
      {
        field: "createdAt",
        from: "createdFrom",
        to: "createdTo"
      }
    ]
  });

  const { rows, count } = await Contact.findAndCountAll({
    where: listOptions.where,
    order: [[listOptions.sortBy, listOptions.sortOrder]],
    limit: listOptions.limit,
    offset: listOptions.offset
  });

  return buildPaginatedResponse({
    rows,
    count,
    ...listOptions
  });
};

export const getContactByIdService = async (id) => {
  const contact = await Contact.findByPk(id);

  if (!contact) {
    throw new ApiError("Contact not found", 404);
  }

  return contact;
};

export const deleteContactService = async (id) => {
  const contact = await Contact.findByPk(id);

  if (!contact) {
    throw new ApiError("Contact not found", 404);
  }

  await contact.destroy();
};
