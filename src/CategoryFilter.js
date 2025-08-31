import React from 'react';

function CategoryFilter({ dishes, category, setCategory }) {
  const categories = ['all', ...new Set(dishes.map((dish) => dish.category))];
  return (
    <div>
      <form>
        <fieldset>
          <legend>category</legend>
          {categories.map((cat) => (
            <label key={cat}>
              {cat}
              <input
                type="radio"
                name="category"
                value={cat}
                checked={category === cat}
                onChange={(e) => setCategory(e.target.value)}
              ></input>
            </label>
          ))}
        </fieldset>
      </form>
    </div>
  );
}

export default CategoryFilter;
