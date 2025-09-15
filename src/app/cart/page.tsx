import CartClient from './cart-client';

export default function CartPage() {

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
      <CartClient />
    </div>
  );
}
