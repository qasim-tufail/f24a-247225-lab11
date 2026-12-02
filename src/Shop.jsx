import { useState, useEffect } from "react";

const MEALS = "http://localhost:3000/meals";

function Shop() {
  const [money, setMoney] = useState(0);
  const [name, setName] = useState("");
  const [plates, setPlates] = useState("");
  const [message, setMessage] = useState("");

  useEffect(function () {
    loadMoney();
  }, []);

  async function loadMoney() {
    const response = await fetch(MEALS);
    const data = await response.json();
    setMoney(data.money);
  }

  function nameIsGood() {
    if (name.trim() === "") {
      setMessage("Type a name.");
      return false;
    }
    return true;
  }

  function numberIsGood() {
    if (plates.trim() === "" || isNaN(Number(plates))) {
      setMessage("Type a number.");
      return false;
    }
    return true;
  }

  async function finish(response) {
    const data = await response.json();
    if (response.ok) {
      setMessage("");
      setName("");
      setPlates("");
    } else {
      setMessage(data.error);
    }
    loadMoney();
  }

  async function add() {
    if (!nameIsGood() || !numberIsGood()) {
      return;
    }
    const response = await fetch(MEALS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), plates: Number(plates) })
    });
    await finish(response);
  }

  async function change() {
    if (!nameIsGood() || !numberIsGood()) {
      return;
    }
    const response = await fetch(MEALS + "/" + encodeURIComponent(name.trim()), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plates: Number(plates) })
    });
    await finish(response);
  }

  async function remove() {
    if (!nameIsGood()) {
      return;
    }
    const response = await fetch(MEALS + "/" + encodeURIComponent(name.trim()), {
      method: "DELETE"
    });
    await finish(response);
  }
  return (
    <div>
      <header>
        <h1>Mess Line</h1>
      </header>

      <main>
        <p>Money {money}</p>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={function (event) { setName(event.target.value); }}
        />
        <input
          type="text"
          placeholder="Count"
          value={plates}
          onChange={function (event) { setPlates(event.target.value); }}
        />
        <button onClick={add}>Add</button>
        <button onClick={change}>Change</button>
        <button onClick={remove}>Remove</button>

        <p>{message}</p>
      </main>
    </div>
  );
}

export default Shop;