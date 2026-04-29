import "./App.css";
import { useState } from "react";
import MenuItem from "./MenuItem";

function App() {
  const menuData = [
    { id: 1, name: "Chicken Biryani", price: 500, isSpicy: true },
    { id: 2, name: "Beef Biryani", price: 600, isSpicy: true },
    { id: 3, name: "White Biryani", price: 550, isSpicy: false },
    { id: 4, name: "Veg Biryani", price: 400, isSpicy: false },
  ];

  const [menu, setMenu] = useState(menuData);

  const showNonSpicy = () => {
    const filtered = menuData.filter((item) => item.isSpicy === false);
    setMenu(filtered);
  };

  return (
    <div className="container">
      <h1>🍽️ Biryani Menu</h1>

      <button onClick={showNonSpicy}>Show Non-Spicy Only</button>

      <div className="menu">
        {menu.map((item) => (
          <MenuItem
            key={item.id}
            name={item.name}
            price={item.price}
            isSpicy={item.isSpicy}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
