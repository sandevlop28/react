import { memo, useContext } from "react";
import { Link, useParams } from "react-router";
import restaurants from "../data/restaurants";
import { CartContext } from "../context/CartContext";

const RestaurantRow = memo(function RestaurantRow({ restaurant, count, onChange }) {
  console.log("Render:", restaurant.name);

  return (
    <article className="flex items-center gap-5 bg-white rounded-2xl p-5 shadow-[0_3px_12px_rgba(0,0,0,0.06)]">
      <span className="text-[48px]">{restaurant.image}</span>

      <div className="flex-1 min-w-0 [overflow-wrap:anywhere]">
        <h3 className="mb-2">{restaurant.name}</h3>
        <p className="m-0 text-[#686b78]">{restaurant.food}</p>
      </div>

      <span className="rating">⭐ {restaurant.rating}</span>
      <button onClick={() => onChange(restaurant.id, -1)}>−</button>
      <span>{count}</span>
      <button onClick={() => onChange(restaurant.id, 1)}>+</button>
    </article>
  );
});

function Restaurant() {
  const { id } = useParams();
  const { items, changeQuantity } = useContext(CartContext);

  
  const visibleRestaurants = id
    ? restaurants.filter((r) => String(r.id) === id)
    : restaurants;

  // Restaurant id doesn't exist (e.g. /restaurant/999)
  if (id && visibleRestaurants.length === 0) {
    return (
      <main className="min-h-screen bg-[#f5f5f6] px-4 py-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-2xl font-extrabold text-[#282c3f]">
            Restaurant not found
          </h1>
          <Link
            to="/"
            className="mt-4 inline-block font-semibold text-[#fc8019] hover:underline"
          >
            ← Back to restaurants
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f6] px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-extrabold text-[#282c3f]">
          🍽️ {id ? "Restaurant" : "Available Restaurants"}
        </h1>
        <p className="text-[#686b78]">Explore restaurants near you</p>

        {id && (
          <Link
            to="/"
            className="mt-4 inline-block text-sm font-semibold text-[#fc8019] hover:underline"
          >
            ← Back to restaurants
          </Link>
        )}

        <div className="mt-6 flex flex-col gap-4">
          {visibleRestaurants.map((r) => (
            <RestaurantRow
              key={r.id}
              restaurant={r}
              count={items[r.id] || 0}
              onChange={changeQuantity}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Restaurant;