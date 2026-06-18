const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { AppError } = require('../middleware/errorHandler');
const { paginate, formatPagination, PAGE_SIZE } = require('../utils/paginationHelper');

exports.createOrder = async (req, res, next) => {
  try {
    const { shippingInfo, paymentMethod, items } = req.body;

    if (!shippingInfo || !paymentMethod) {
      return next(new AppError('Shipping info and payment method are required', 400));
    }

    // If items provided directly, use them; otherwise fetch from cart
    let orderItems = items;

    if (!orderItems || orderItems.length === 0) {
      const cart = await Cart.findOne({ user: req.user._id });
      if (!cart || cart.items.length === 0) {
        return next(new AppError('Cart is empty', 400));
      }

      orderItems = await Promise.all(
        cart.items.map(async (item) => {
          const product = await Product.findById(item.product);
          if (!product) {
            return next(new AppError('Product not found in cart', 404));
          }
          return {
            product: item.product,
            name: product.name,
            quantity: item.quantity,
            price: item.price,
            image: product.images[0] || '',
          };
        })
      );
    } else {
      // Validate and enrich provided items
      orderItems = await Promise.all(
        orderItems.map(async (item) => {
          const product = await Product.findById(item.productId || item.product);
          if (!product) {
            throw new AppError(`Product ${item.productId || item.product} not found`, 404);
          }
          return {
            product: product._id,
            name: product.name,
            quantity: item.quantity,
            price: product.salePrice || product.price,
            image: product.images[0] || '',
          };
        })
      );
    }

    // Calculate totals
    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingAmount = totalAmount >= 100 ? 0 : 10;
    const taxAmount = Math.round(totalAmount * 0.08 * 100) / 100;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingInfo,
      paymentMethod,
      totalAmount,
      shippingAmount,
      taxAmount,
    });

    // Clear the user's cart after successful order
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    // Update product stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!order) {
      return next(new AppError('Order not found', 404));
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, pageSize = PAGE_SIZE, status } = req.query;

    let filter = {};
    if (status) filter.status = status;

    const total = await Order.countDocuments(filter);
    const orders = await Order.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(pageSize))
      .limit(Number(pageSize));

    res.json(orders);
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return next(new AppError('Invalid status value', 400));
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, isDelivered: status === 'delivered', isPaid: status !== 'cancelled' && status !== 'pending' },
      { new: true }
    ).populate('user', 'name email');

    if (!order) {
      return next(new AppError('Order not found', 404));
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};