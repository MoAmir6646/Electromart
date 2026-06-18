const PAGE_SIZE = 12;

const paginate = (query, page = 1, pageSize = PAGE_SIZE) => {
  const skip = (page - 1) * pageSize;
  return {
    skip,
    limit: pageSize,
    page: Number(page),
    pageSize,
  };
};

const formatPagination = (total, page, pageSize) => {
  const totalPages = Math.ceil(total / pageSize) || 1;
  return {
    page,
    totalPages,
    total,
  };
};

module.exports = { paginate, formatPagination, PAGE_SIZE };