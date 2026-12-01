/**
 * APIFeatures Utility
 * Provides composable Mongoose query chaining for search, filtering, sorting, and pagination.
 */
class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  /**
   * Keyword search across craft name, description, category, and location
   */
  search() {
    if (this.queryString.search || this.queryString.keyword) {
      const term = (this.queryString.search || this.queryString.keyword).trim();
      const regex = new RegExp(term, 'i');
      this.query = this.query.find({
        $or: [
          { name: regex },
          { description: regex },
          { category: regex },
          { location: regex },
          { artisanName: regex },
        ],
      });
    }
    return this;
  }

  /**
   * Filter by category, region, rating, stock, and price bounds
   */
  filter() {
    const queryObj = { ...this.queryString };
    const excludedFields = ['page', 'sort', 'limit', 'fields', 'search', 'keyword'];
    excludedFields.forEach((field) => delete queryObj[field]);

    const filters = {};

    if (queryObj.category && queryObj.category !== 'All') {
      filters.category = new RegExp(`^${queryObj.category}$`, 'i');
    }

    if (queryObj.region && queryObj.region !== 'All') {
      filters.location = new RegExp(queryObj.region, 'i');
    }

    if (queryObj.tab && queryObj.tab !== 'all') {
      filters.tab = queryObj.tab;
    }

    if (queryObj.inStock === 'true') {
      filters.countInStock = { $gt: 0 };
    }

    if (queryObj.minRating) {
      filters.rating = { $gte: Number(queryObj.minRating) };
    }

    if (queryObj.minPrice || queryObj.maxPrice) {
      filters.price = {};
      if (queryObj.minPrice) filters.price.$gte = Number(queryObj.minPrice);
      if (queryObj.maxPrice) filters.price.$lte = Number(queryObj.maxPrice);
    }

    if (queryObj.featured === 'true') {
      filters.isFeatured = true;
    }

    this.query = this.query.find(filters);
    return this;
  }

  /**
   * Sort by price, rating, or newest
   */
  sort() {
    const sortBy = this.queryString.sort;
    switch (sortBy) {
      case 'price-asc':
        this.query = this.query.sort('price');
        break;
      case 'price-desc':
        this.query = this.query.sort('-price');
        break;
      case 'rating':
        this.query = this.query.sort('-rating -numReviews');
        break;
      case 'newest':
        this.query = this.query.sort('-createdAt');
        break;
      default:
        this.query = this.query.sort(sortBy || '-isFeatured -createdAt');
        break;
    }
    return this;
  }

  /**
   * Paginate results
   */
  paginate(defaultLimit = 12) {
    const page = Math.max(1, Number(this.queryString.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(this.queryString.limit) || defaultLimit));
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

export default APIFeatures;
