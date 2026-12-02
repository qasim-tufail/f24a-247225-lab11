import { useState, useEffect } from "react";

const MEALS = "http://localhost:3000/meals";

function Shop() {
  const [money, setMoney] = useState(0);

  useEffect(function () {
    loadMoney();
  }, []);

  async function loadMoney() {
    const response = await fetch(MEALS);
    const data = await response.json();
    setMoney(data.money);
  }

  return (
    <div>
      <header>
        <h1>Mess Line</h1>
      </header>

      <main>
        <p>Money {money}</p>
      </main>
    </div>
  );
}

export default Shop;