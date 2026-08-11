export function cartCount(cart) {
  return Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
}

export function cartTotal(cart) {
  return Object.values(cart).reduce((sum, item) => sum + item.qty * item.price, 0);
}

export function cloneCart(cart) {
  return Object.fromEntries(Object.entries(cart).map(([id, item]) => [id, { ...item }]));
}
