function total(items, coupon) {
  const sum = items.reduce((acc, item) => acc + item.price, 0);
  if (coupon && coupon.amount) {
    return sum - coupon.amount;
  }
  return sum;
}

module.exports = { total };
