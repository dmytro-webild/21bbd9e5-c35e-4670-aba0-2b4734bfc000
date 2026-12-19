export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/shop', label: 'Seed Store', pageFile: 'ShopPage' },
  { path: '/cart', label: 'Cart', pageFile: 'CartPage' },
  { path: '/checkout', label: 'Checkout', pageFile: 'CheckoutPage' },
  { path: '/account', label: 'Farmer Account', pageFile: 'AccountPage' },
];
