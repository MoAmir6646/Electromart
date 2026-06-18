export const calculateDiscount = (originalPrice, discountPercent) => {
  const discounted = originalPrice - (originalPrice * discountPercent) / 100;
  return Math.round(discounted * 100) / 100;
};

export const calculateDiscountPercent = (originalPrice, salePrice) => {
  if (!originalPrice || originalPrice <= 0) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};