export const calculateDiscount = (price: number, userType: string) => {
  if (userType === "premium") {
    return price * 0.9; // 10% off
  }
  if (userType === "employee") {
    return price * 0.8; // 20% off
  }
  return price; // Standard user
};