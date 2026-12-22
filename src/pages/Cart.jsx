import { useContext } from "react";
import { Link } from "react-router";
import { CartContext } from "../context/CartContext";
import restaurants from "../data/restaurants";

function Cart() {
  const { items, quantity, isFirstOrder, changeQuantity, dispatch } =
    useContext(CartContext);

  const price = 250; // dummy price
  const total = quantity * price;
  const discount = isFirstOrder ? Math.round(total * 0.1) : 0;

  return (
    <main className="min-h-screen bg-[#f5f5f6] px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-2xl font-extrabold text-[#282c3f]">
          🛒 Your Cart
        </h1>

        {/* Cart items */}
        <div className="flex flex-col gap-3">
          {restaurants
            .filter((r) => items[r.id] > 0)
            .map((r) => (
              <article
                key={r.id}
                className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
              >
                <span className="text-4xl">{r.image}</span>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-semibold text-[#282c3f]">
                    {r.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#7e808c]">
                    ₹{price} × {items[r.id]}
                  </p>
                </div>

                {/* Quantity stepper */}
                <div className="flex items-center overflow-hidden rounded-lg border border-[#fc8019]">
                  <button
                    onClick={() => changeQuantity(r.id, -1)}
                    className="px-3 py-1 text-lg font-bold text-[#fc8019] transition hover:bg-orange-50"
                  >
                    −
                  </button>
                  <span className="px-3 font-semibold text-[#282c3f]">
                    {items[r.id]}
                  </span>
                  <button
                    onClick={() => changeQuantity(r.id, 1)}
                    className="px-3 py-1 text-lg font-bold text-[#fc8019] transition hover:bg-orange-50"
                  >
                    +
                  </button>
                </div>
              </article>
            ))}
        </div>

        {quantity === 0 ? (
          <div className="mt-10 rounded-xl bg-white p-8 text-center shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
            <p className="text-5xl">🛍️</p>
            <p className="mt-3 text-[#686b78]">Your cart is empty</p>
            <Link
              to="/restaurant"
              className="mt-4 inline-block font-semibold text-[#fc8019] hover:underline"
            >
              Add food →
            </Link>
          </div>
        ) : (
          <>
            {/* Bill details */}
            <section className="mt-6 rounded-xl bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
              <h2 className="mb-4 text-lg font-bold text-[#282c3f]">
                Bill Details
              </h2>

              <div className="mb-2 flex justify-between text-sm text-[#686b78]">
                <span>Item total</span>
                <span>₹{total}</span>
              </div>

              {isFirstOrder && (
                <div className="mb-2 flex justify-between text-sm font-medium text-[#0f8a65]">
                  <span>First order discount (10%)</span>
                  <span>−₹{discount}</span>
                </div>
              )}

              <div className="mt-3 flex justify-between border-t border-dashed border-[#d4d5d9] pt-3 text-base font-bold text-[#282c3f]">
                <span>To Pay</span>
                <span>₹{total - discount}</span>
              </div>
            </section>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/tracking"
                onClick={() => dispatch({ type: "placeOrder" })}
                className="block rounded-xl bg-[#fc8019] py-4 text-center text-base font-bold text-white shadow-[0_4px_12px_rgba(252,128,25,0.35)] transition hover:bg-[#e67310]"
              >
                Place Order
              </Link>

              <button
                onClick={() => dispatch({ type: "clear" })}
                className="text-sm font-semibold text-[#686b78] transition hover:text-red-600"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Cart;