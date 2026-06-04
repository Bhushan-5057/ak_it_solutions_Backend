import { Op } from "sequelize";
import ApiError from "./apiError.js";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

const toPositiveInteger = (value, fallback) => {
  const parsedValue = Number.parseInt(value, 10);

  if (!Number.isFinite(parsedValue) || parsedValue < 1) {
    return fallback;
  }

  return parsedValue;
};

const normalizeSortOrder = (sortOrder) => {
  return String(sortOrder || "DESC").toUpperCase() === "ASC" ? "ASC" : "DESC";
};

export const buildListQueryOptions = ({
  query = {},
  searchableFields = [],
  allowedSortFields = [],
  defaultSortBy = "createdAt",
  exactFilters = [],
  likeFilters = [],
  dateFilters = []
}) => {
  const page = toPositiveInteger(query.page, DEFAULT_PAGE);
  const limit = Math.min(toPositiveInteger(query.limit, DEFAULT_LIMIT), MAX_LIMIT);
  const offset = (page - 1) * limit;
  const sortBy = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : defaultSortBy;
  const sortOrder = normalizeSortOrder(query.sortOrder);
  const where = {};
  const filters = {};

  if (query.sortBy && !allowedSortFields.includes(query.sortBy)) {
    throw new ApiError(`Invalid sortBy field: ${query.sortBy}`, 400);
  }

  exactFilters.forEach((field) => {
    if (query[field] !== undefined && query[field] !== "") {
      where[field] = query[field];
      filters[field] = query[field];
    }
  });

  likeFilters.forEach((field) => {
    if (query[field] !== undefined && query[field] !== "") {
      where[field] = {
        [Op.like]: `%${query[field]}%`
      };
      filters[field] = query[field];
    }
  });

  dateFilters.forEach(({ field, from, to }) => {
    const range = {};

    if (query[from]) {
      range[Op.gte] = query[from];
      filters[from] = query[from];
    }

    if (query[to]) {
      range[Op.lte] = query[to];
      filters[to] = query[to];
    }

    if (Object.keys(range).length) {
      where[field] = range;
    }
  });

  const search = typeof query.search === "string" ? query.search.trim() : "";

  if (search) {
    where[Op.or] = searchableFields.map((field) => ({
      [field]: {
        [Op.like]: `%${search}%`
      }
    }));
  }

  return {
    page,
    limit,
    offset,
    sortBy,
    sortOrder,
    where,
    search,
    filters
  };
};

export const buildPaginatedResponse = ({
  rows,
  count,
  page,
  limit,
  sortBy,
  sortOrder,
  search,
  filters
}) => {
  return {
    data: rows,
    meta: {
      pagination: {
        page,
        limit,
        totalItems: count,
        totalPages: Math.ceil(count / limit)
      },
      search: search || null,
      filters,
      sorting: {
        sortBy,
        sortOrder
      }
    }
  };
};
