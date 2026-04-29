import "./App.css";

function MenuItem(props) {
  return (
    <div className={`card ${props.isSpicy ? "spicy" : ""}`}>
      <h3>
        {props.name} {props.isSpicy ? "🔥" : ""}
      </h3>

      <p>Rs {props.price}</p>
    </div>
  );
}

export default MenuItem;
