const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

class PaginationService {
  /**
   * Busca registros paginados de um repositório do TypeORM.
   * Lê ?page= e ?limit= da query string.
   *
   * @param {import('typeorm').Repository} repository
   * @param {{ page?: string|number, limit?: string|number }} query
   * @param {import('typeorm').FindManyOptions} [options] relations, order, where...
   */
  static async paginate(repository, query = {}, options = {}) {
    const page = Math.max(parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(query.limit, 10) || DEFAULT_LIMIT, 1), MAX_LIMIT);

    const [data, total] = await repository.findAndCount({
      order: { id: 'DESC' },
      ...options,
      skip: (page - 1) * limit,
      take: limit,
    });

    const lastPage = Math.max(Math.ceil(total / limit), 1);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        lastPage,
        prevPage: page > 1 ? page - 1 : null,
        nextPage: page < lastPage ? page + 1 : null,
      },
    };
  }
}

module.exports = PaginationService;
