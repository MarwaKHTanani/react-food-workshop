import React from 'react';
import dishes from './data';
import DishList from './DishList';
import PriceFilter from './PriceFilter';
import CategoryFilter from './CategoryFilter';
// const categories = [
//   "all",
//   "burger",
//   "hot dog",
//   "sandwich",
//   "fries",
//   "topping",
//   "drink",
//   "extra",
// ];

function App() {
  const [minPrice, setMin] = React.useState(0);
  const [maxPrice, setMax] = React.useState(10);
  const [category, setCategory] = React.useState('all');
  return (
    <main>
      <section className="filters">
        <h1>Burger Place</h1>
        <h2>Filters</h2>
        <PriceFilter
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMax={setMax}
          setMin={setMin}
        ></PriceFilter>
        <CategoryFilter
          dishes={dishes}
          category={category}
          setCategory={setCategory}
        ></CategoryFilter>
      </section>
      <DishList
        dishes={dishes}
        minPrice={minPrice}
        maxPrice={maxPrice}
        category={category}
      ></DishList>
    </main>
  );
}

export default App;
