import React from 'react';

function DishList({ dishes, minPrice, maxPrice, category }) {
  const filters = dishes
    .filter((dish) => dish.price >= minPrice && dish.price <= maxPrice)
    .filter((dish) => category === 'all' || dish.category === category);

  return (
    <div>
      <section className="dishes">
        <h2>Dishes</h2>
        <ul className="grid">
          {filters.map((dish) => (
            <li key={dish.id} className="card">
              <h4>{dish.name}</h4>
              <p>{dish.description}</p>
              <span>{dish.price}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default DishList;
