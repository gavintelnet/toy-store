export const FormatPrice = (price: number, discount: number) => {
  if (discount) {
    const finalPrice = price - price * (discount / 100);
    return finalPrice;
  } else {
    return price;
  }
};
