import React from 'react';

function PriceFilter({ minPrice, maxPrice, setMax, setMin }) {
  return (
    <div>
      <form>
        <fieldset>
          <legend>price</legend>
          <label>
            Min price
            <input
              type="range"
              mim="0"
              max="10"
              value={minPrice}
              onChange={(e) => setMin(e.target.value)}
            ></input>
          </label>
          <label>
            Max price
            <input
              type="range"
              mim="0"
              max="10"
              value={maxPrice}
              onChange={(e) => setMax(e.target.value)}
            ></input>
          </label>
        </fieldset>
      </form>
    </div>
  );
}

export default PriceFilter;
