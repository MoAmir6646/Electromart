const Product = require('../models/Product');
const Category = require('../models/Category');
const { AppError } = require('../middleware/errorHandler');
const { paginate, formatPagination, PAGE_SIZE } = require('../utils/paginationHelper');

exports.getProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      pageSize = PAGE_SIZE,
      category,
      minPrice,
      maxPrice,
      rating,
      sort,
      search,
      featured,
    } = req.query;

    let filter = { isActive: true };

    if (category) {
      let categoryFilter = {};
      if (category.match(/^[0-9a-fA-F]{24}$/)) {
        categoryFilter = { _id: category };
      } else {
        categoryFilter = { slug: category };
      }
      const cat = await Category.findOne(categoryFilter);
      if (cat) filter.category = cat._id;
    }

    if (minPrice || maxPrice) {
      const priceFilter = {};
      if (minPrice) priceFilter.$gte = Number(minPrice);
      if (maxPrice) priceFilter.$lte = Number(maxPrice);
      filter.price = priceFilter;
    }

    if (rating) {
      filter.rating = { $gte: Number(rating) };
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    let sortOption = {};
    switch (sort) {
      case 'price_low':
        sortOption = { price: 1 };
        break;
      case 'price_high':
        sortOption = { price: -1 };
        break;
      case 'rating':
        sortOption = { rating: -1 };
        break;
      case 'popular':
        sortOption = { numReviews: -1 };
        break;
      case 'newest':
        sortOption = { createdAt: -1 };
        break;
      default:
        sortOption = { createdAt: -1 };
    }

    const { skip, limit } = paginate({}, page, pageSize);
    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .sort(sortOption)
      .skip((Number(page) - 1) * Number(pageSize))
      .limit(Number(pageSize));

    res.json({
      products,
      pagination: formatPagination(total, Number(page), Number(pageSize)),
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');
    if (!product) {
      return next(new AppError('Product not found', 404));
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

exports.getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate('category', 'name slug');
    if (!product) {
      return next(new AppError('Product not found', 404));
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

exports.searchProducts = async (req, res, next) => {
  try {
    const { q, page = 1, pageSize = PAGE_SIZE } = req.query;

    if (!q) {
      return next(new AppError('Search query is required', 400));
    }

    const filter = {
      isActive: true,
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ],
    };

    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(pageSize))
      .limit(Number(pageSize));

    res.json({
      products,
      pagination: formatPagination(total, Number(page), Number(pageSize)),
    });
  } catch (error) {
    next(error);
  }
};

exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ featured: true, isActive: true })
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .limit(8);

    res.json(products);
  } catch (error) {
    next(error);
  }
};

exports.getNewArrivals = async (req, res, next) => {
  try {
    const products = await Product.find({ isActive: true })
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .limit(8);

    res.json(products);
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const productData = req.body;

    // Handle images from multer or JSON
    if (req.files && req.files.length > 0) {
      productData.images = req.files.map((f) => `/uploads/products/${f.filename}`);
    } else if (req.body.images && typeof req.body.images === 'string') {
      productData.images = JSON.parse(req.body.images);
    }

    // Handle specs
    if (req.body.specs && typeof req.body.specs === 'string') {
      productData.specs = JSON.parse(req.body.specs);
    }

    // Handle salePrice - convert empty string to null
    if (productData.salePrice === '' || productData.salePrice === undefined) {
      productData.salePrice = null;
    }

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const productData = req.body;

    if (req.files && req.files.length > 0) {
      productData.images = req.files.map((f) => `/uploads/products/${f.filename}`);
    } else if (req.body.images && typeof req.body.images === 'string') {
      productData.images = JSON.parse(req.body.images);
    }

    if (req.body.specs && typeof req.body.specs === 'string') {
      productData.specs = JSON.parse(req.body.specs);
    }

    if (productData.salePrice === '' || productData.salePrice === undefined) {
      productData.salePrice = null;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, productData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return next(new AppError('Product not found', 404));
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return next(new AppError('Product not found', 404));
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};