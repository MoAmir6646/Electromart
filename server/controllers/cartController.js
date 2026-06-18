const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { AppError } = require('../middleware/errorHandler');

const formatCartItem = async (item) => {
  const product = await Product.findById(item.product).select(
    'name slug price salePrice images category featured stock'
  );
  if (!product) return null;

  return {
    _id: item._id,
    productId: product._id,
    name: product.name,
    slug: product.slug,
    price: item.price,
    salePrice: product.salePrice,
    images: product.images,
    category: product.category,
    featured: product.featured,
    stock: product.stock,
    quantity: item.quantity,
  };
};

const formatCartItems = async (cart) => {
  const items = await Promise.all(cart.items.map(formatCartItem));
  return items.filter((item) => item !== null);
};

exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const items = await formatCartItems(cart);
    res.json(items);
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return next(new AppError('Product not found', 404));
    }

    if (product.stock < quantity) {
      return next(new AppError('Not enough stock available', 400));
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find((item) => item.product.toString() === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.price = product.salePrice || product.price;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price: product.salePrice || product.price,
      });
    }

    await cart.save();
    const items = await formatCartItems(cart);
    res.json(items);
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const itemId = req.params.itemId;

    if (!quantity || quantity < 1) {
      return next(new AppError('Quantity must be at least 1', 400));
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return next(new AppError('Cart not found', 404));
    }

    const item = cart.items.find((i) => i._id.toString() === itemId);
    if (!item) {
      return next(new AppError('Cart item not found', 404));
    }

    const product = await Product.findById(item.product);
    if (product && product.stock < quantity) {
      return next(new AppError('Not enough stock available', 400));
    }

    item.quantity = quantity;
    if (product) {
      item.price = product.salePrice || product.price;
    }

    await cart.save();
    const items = await formatCartItems(cart);
    res.json(items);
  } catch (error) {
    next(error);
  }
};

exports.removeFromCart = async (req, res, next) => {
  try {
    const itemId = req.params.itemId;

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return next(new AppError('Cart not found', 404));
    }

    cart.items = cart.items.filter((i) => i._id.toString() !== itemId);
    await cart.save();

    const items = await formatCartItems(cart);
    res.json(items);
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    cart.items = [];
    await cart.save();

    res.json([]);
  } catch (error) {
    next(error);
  }
};